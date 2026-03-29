import dotenv from "dotenv";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { prescriptionPrompt, symptomPrompt } from "../prompts/index.js";

dotenv.config();

const DEFAULT_GEMINI_MODEL = process.env.GEMINI_MODEL || "gemini-2.5-flash";
const DEFAULT_GEMINI_FALLBACK_MODELS = ["gemini-2.5-flash-lite"];
const LIVE_MODE = "live";
const MOCK_MODE = "mock";

function parseModelList(value) {
  if (typeof value !== "string") {
    return [];
  }

  return value
    .split(",")
    .map((entry) => entry.trim())
    .filter(Boolean);
}

function uniqueValues(values) {
  return [...new Set(values.filter(Boolean))];
}

class AIService {
  constructor() {
    this.genAI = null;
    this.primaryModelName = DEFAULT_GEMINI_MODEL;
    this.modelNames = uniqueValues([
      this.primaryModelName,
      ...parseModelList(process.env.GEMINI_FALLBACK_MODELS),
      ...DEFAULT_GEMINI_FALLBACK_MODELS,
    ]);
    this.modelCache = new Map();
  }

  initialize() {
    if (!process.env.GEMINI_API_KEY) {
      console.warn(
        "GEMINI_API_KEY is not set. AI features will return mock responses.",
      );
      return false;
    }

    this.genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    console.log(
      `Gemini AI initialized with models: ${this.modelNames.join(", ")}`,
    );
    return true;
  }

  isReady() {
    return Boolean(this.genAI);
  }

  createResult(data, mode = LIVE_MODE, fallbackReason = null, modelName = null) {
    return {
      data,
      mode,
      fallbackReason,
      modelName,
    };
  }

  getErrorMessage(error) {
    if (!error) {
      return "";
    }

    if (typeof error === "string") {
      return error;
    }

    return error.cause?.message || error.message || String(error);
  }

  getFallbackReason(error) {
    if (error?.fallbackReason) {
      return error.fallbackReason;
    }

    const message = this.getErrorMessage(error).toLowerCase();

    if (!message) {
      return "provider_error";
    }

    if (
      message.includes("429")
      || message.includes("quota")
      || message.includes("rate limit")
      || message.includes("too many requests")
    ) {
      return "quota_exceeded";
    }

    if (
      message.includes("api key")
      || message.includes("unauthorized")
      || message.includes("forbidden")
      || message.includes("permission")
    ) {
      return "auth_error";
    }

    if (
      message.includes("fetch")
      || message.includes("network")
      || message.includes("timeout")
      || message.includes("timed out")
      || message.includes("enotfound")
      || message.includes("econn")
    ) {
      return "network_error";
    }

    if (message.includes("parse") || message.includes("json")) {
      return "invalid_json";
    }

    return "provider_error";
  }

  logMockFallback(feature, reason, error) {
    const message = this.getErrorMessage(error);
    console.warn(
      `Falling back to mock ${feature} (${reason})${message ? `: ${message}` : ""}`,
    );
  }

  shouldTryNextModel(reason, currentIndex) {
    if (currentIndex >= this.modelNames.length - 1) {
      return false;
    }

    return [
      "quota_exceeded",
      "invalid_json",
      "empty_response",
      "provider_error",
    ].includes(reason);
  }

  logModelRetry(feature, currentModelName, nextModelName, reason, error) {
    const message = this.getErrorMessage(error);

    console.warn(
      `Retrying ${feature} with ${nextModelName} after ${reason} on ${currentModelName}${message ? `: ${message}` : ""}`,
    );
  }

  getModelBundle(modelName) {
    if (!this.genAI) {
      return null;
    }

    if (!this.modelCache.has(modelName)) {
      this.modelCache.set(modelName, {
        textModel: this.genAI.getGenerativeModel({
          model: modelName,
        }),
        jsonModel: this.genAI.getGenerativeModel({
          model: modelName,
          generationConfig: {
            responseMimeType: "application/json",
          },
        }),
      });
    }

    return this.modelCache.get(modelName);
  }

  async executeAcrossModels(feature, executor) {
    if (!this.genAI) {
      return {
        data: null,
        modelName: null,
        fallbackReason: "not_configured",
        error: null,
      };
    }

    let lastFailure = null;

    for (const [index, modelName] of this.modelNames.entries()) {
      try {
        const result = await executor(modelName, this.getModelBundle(modelName));

        return {
          data: result,
          modelName,
          fallbackReason: null,
          error: null,
        };
      } catch (error) {
        const fallbackReason = this.getFallbackReason(error);

        lastFailure = {
          error,
          modelName,
          fallbackReason,
        };

        if (this.shouldTryNextModel(fallbackReason, index)) {
          this.logModelRetry(
            feature,
            modelName,
            this.modelNames[index + 1],
            fallbackReason,
            error,
          );
          continue;
        }

        return {
          data: null,
          modelName,
          fallbackReason,
          error,
        };
      }
    }

    return {
      data: null,
      modelName: lastFailure?.modelName || null,
      fallbackReason: lastFailure?.fallbackReason || "provider_error",
      error: lastFailure?.error || null,
    };
  }

  async generateText(prompt, feature) {
    return this.executeAcrossModels(feature, async (modelName, { textModel }) => {
      const result = await textModel.generateContent(prompt);
      const text = result.response.text()?.trim();

      if (!text) {
        const error = new Error("Gemini returned an empty text response");
        error.fallbackReason = "empty_response";
        throw error;
      }

      return text;
    });
  }

  async generateJSON(prompt, feature) {
    return this.executeAcrossModels(feature, async (modelName, { jsonModel }) => {
      const result = await jsonModel.generateContent(prompt);
      const parsed = this.parseJSON(result.response.text());

      if (!parsed || parsed.parseError) {
        const error = new Error("Gemini returned invalid JSON");
        error.fallbackReason = parsed?.parseError ? "invalid_json" : "empty_response";
        error.rawText = parsed?.rawText || "";
        throw error;
      }

      return parsed;
    });
  }

  async analyzePrescriptionImage(imageBase64, mimeType = "image/jpeg") {
    if (!this.isReady()) {
      return this.createResult(
        this.getMockOCRResult(),
        MOCK_MODE,
        "not_configured",
      );
    }

    const generation = await this.generateText(
      [
        {
          inlineData: {
            mimeType,
            data: imageBase64,
          },
        },
        `Extract all visible text from this medical prescription image.
Return plain text only.
Include the doctor or hospital name, patient details, date, medicine names, dosages, and instructions if visible.`,
      ],
      "prescription OCR",
    );

    if (!generation.data) {
      this.logMockFallback(
        "prescription OCR",
        generation.fallbackReason,
        generation.error,
      );
      return this.createResult(
        "",
        MOCK_MODE,
        generation.fallbackReason,
        generation.modelName,
      );
    }

    return this.createResult(
      generation.data,
      LIVE_MODE,
      null,
      generation.modelName,
    );
  }

  async explainPrescription(ocrText, healthContext, language = "en") {
    if (!this.isReady()) {
      return this.createResult(
        this.getMockPrescriptionExplanation(
          language,
          healthContext,
          "not_configured",
        ),
        MOCK_MODE,
        "not_configured",
      );
    }

    const prompt = prescriptionPrompt.build(ocrText, healthContext, language);
    const generation = await this.generateJSON(prompt, "prescription explanation");

    if (!generation.data) {
      this.logMockFallback(
        "prescription explanation",
        generation.fallbackReason,
        generation.error,
      );
      return this.createResult(
        this.getMockPrescriptionExplanation(
          language,
          healthContext,
          generation.fallbackReason,
        ),
        MOCK_MODE,
        generation.fallbackReason,
        generation.modelName,
      );
    }

    return this.createResult(
      generation.data,
      LIVE_MODE,
      null,
      generation.modelName,
    );
  }

  async analyzeSymptoms(symptoms, healthContext, language = "en") {
    if (!this.isReady()) {
      return this.createResult(
        this.getMockSymptomAnalysis(language, "not_configured"),
        MOCK_MODE,
        "not_configured",
      );
    }

    const prompt = symptomPrompt.build(symptoms, healthContext, language);
    const generation = await this.generateJSON(prompt, "symptom analysis");

    if (!generation.data) {
      this.logMockFallback(
        "symptom analysis",
        generation.fallbackReason,
        generation.error,
      );
      return this.createResult(
        this.getMockSymptomAnalysis(language, generation.fallbackReason),
        MOCK_MODE,
        generation.fallbackReason,
        generation.modelName,
      );
    }

    return this.createResult(
      generation.data,
      LIVE_MODE,
      null,
      generation.modelName,
    );
  }

  parseJSON(text) {
    if (!text) {
      return {
        parseError: true,
        rawText: "",
      };
    }

    if (typeof text !== "string") {
      return text;
    }

    const trimmed = text.trim();
    const codeBlockMatch = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/);
    const candidate = codeBlockMatch ? codeBlockMatch[1].trim() : trimmed;

    try {
      return JSON.parse(candidate);
    } catch {
      const firstBrace = candidate.indexOf("{");
      const lastBrace = candidate.lastIndexOf("}");

      if (firstBrace !== -1 && lastBrace > firstBrace) {
        try {
          return JSON.parse(candidate.slice(firstBrace, lastBrace + 1));
        } catch {
          // Fall through to the raw text response below.
        }
      }

      return {
        parseError: true,
        rawText: text,
      };
    }
  }

  getFallbackNotice(language, reason, feature) {
    const notices = {
      prescription: {
        not_configured:
          "Live prescription AI is not configured yet, so a demo explanation is being shown.",
        quota_exceeded:
          "Live prescription AI is temporarily unavailable because the Gemini quota for the current model has been exhausted.",
        auth_error:
          "Live prescription AI is unavailable because the Gemini API credentials were rejected.",
        network_error:
          "Live prescription AI is temporarily unavailable because the Gemini service could not be reached.",
        invalid_json:
          "Live prescription AI returned an unreadable response, so a safe fallback explanation is shown instead.",
        empty_response:
          "Live prescription AI returned an empty response, so a safe fallback explanation is shown instead.",
        provider_error:
          "Live prescription AI is temporarily unavailable, so a safe fallback explanation is shown instead.",
      },
      symptom: {
        not_configured:
          "Live symptom AI is not configured yet, so a demo response is being shown.",
        quota_exceeded:
          "Live symptom AI is temporarily unavailable because the Gemini quota for the current model has been exhausted.",
        auth_error:
          "Live symptom AI is unavailable because the Gemini API credentials were rejected.",
        network_error:
          "Live symptom AI is temporarily unavailable because the Gemini service could not be reached.",
        invalid_json:
          "Live symptom AI returned an unreadable response, so a safe fallback response is shown instead.",
        empty_response:
          "Live symptom AI returned an empty response, so a safe fallback response is shown instead.",
        provider_error:
          "Live symptom AI is temporarily unavailable, so a safe fallback response is shown instead.",
      },
    };

    const featureNotices = notices[feature] || notices.symptom;
    return featureNotices[reason] || featureNotices.provider_error;
  }

  getMockPrescriptionExplanation(language, healthContext, fallbackReason = "not_configured") {
    const warning = healthContext?.allergies?.length
      ? `Review allergies before taking new medicines: ${healthContext.allergies.join(", ")}.`
      : "Follow the prescribing doctor's instructions carefully.";

    if (fallbackReason !== "not_configured") {
      return {
        summary: this.getFallbackNotice(language, fallbackReason, "prescription"),
        medicines: [],
        generalInstructions: [
          "Review the OCR text below carefully.",
          "Follow your doctor's written instructions exactly.",
          "Ask a doctor or pharmacist to confirm any unclear medicine names or doses.",
        ],
        warningsForPatient: [warning],
        disclaimer:
          "This information is for educational purposes only. Always follow your doctor's advice.",
      };
    }

    return {
      summary: this.getFallbackNotice(language, fallbackReason, "prescription"),
      medicines: [
        {
          name: "Paracetamol 500mg",
          genericName: "Acetaminophen",
          purpose: "Helps reduce fever and mild pain.",
          dosage: "1 tablet",
          howToTake: "Take after food every 6 hours if needed.",
          duration: "3-5 days",
          sideEffects: ["Nausea", "Rare liver issues if overdosed"],
          precautions: [warning],
        },
      ],
      generalInstructions: [
        "Drink enough water",
        "Do not change the prescription without a doctor",
      ],
      warningsForPatient: [warning],
      disclaimer:
        "This information is for educational purposes only. Always follow your doctor's advice.",
    };
  }

  getMockSymptomAnalysis(language, fallbackReason = "not_configured") {
    if (fallbackReason !== "not_configured") {
      return {
        urgencyLevel: "medium",
        urgencyExplanation: this.getFallbackNotice(
          language,
          fallbackReason,
          "symptom",
        ),
        possibleCauses: [],
        immediateAdvice: [
          "Monitor your symptoms closely.",
          "Seek urgent medical care if you have trouble breathing, chest pain, severe weakness, confusion, or heavy bleeding.",
        ],
        homeRemedies: [],
        whenToSeeDoctor: [
          "Symptoms are getting worse",
          "A high fever lasts more than 2 to 3 days",
          "You are worried about dehydration, breathing, or severe pain",
        ],
        warningsForPatient: [],
        disclaimer:
          "This information is for educational purposes only. It is not a medical diagnosis.",
      };
    }

    return {
      urgencyLevel: "medium",
      urgencyExplanation: this.getFallbackNotice(
        language,
        fallbackReason,
        "symptom",
      ),
      possibleCauses: [
        {
          condition: "Common cold",
          likelihood: "possible",
          explanation: "A mild viral illness can cause symptoms like these.",
        },
      ],
      immediateAdvice: [
        "Rest and stay hydrated.",
        "Monitor for fever, breathing difficulty, or worsening pain.",
      ],
      homeRemedies: [
        {
          remedy: "Warm fluids",
          instructions: "Sip warm water or soup during the day.",
          caution: "Avoid anything that has caused allergy symptoms before.",
        },
      ],
      whenToSeeDoctor: [
        "If symptoms worsen",
        "If high fever lasts more than 2-3 days",
      ],
      warningsForPatient: [],
      disclaimer:
        "This information is for educational purposes only. It is not a medical diagnosis.",
    };
  }

  getMockOCRResult() {
    return `Dr. Demo Clinic
Date: ${new Date().toLocaleDateString()}

Rx:
1. Paracetamol 500mg - Take 1 tablet every 6 hours for fever
2. Cetirizine 10mg - Take 1 tablet at night for allergies
3. Vitamin D3 60000 IU - Take 1 sachet weekly

Instructions:
- Take medicines after food
- Drink plenty of water
- Follow up after 1 week`;
  }
}

const aiService = new AIService();
aiService.initialize();

export default aiService;
