import { GoogleGenerativeAI } from "@google/generative-ai";
import { prescriptionPrompt, symptomPrompt } from "../prompts/index.js";

const DEFAULT_GEMINI_MODEL = process.env.GEMINI_MODEL || "gemini-2.5-flash";

class LLMService {
  constructor() {
    this.genAI = null;
    this.model = null;
    this.modelName = DEFAULT_GEMINI_MODEL;
  }

  initialize() {
    if (!process.env.GEMINI_API_KEY) {
      console.warn(
        "⚠️ GEMINI_API_KEY not set. LLM features will use mock responses.",
      );
      return false;
    }

    this.genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    this.model = this.genAI.getGenerativeModel({ model: this.modelName });
    console.log("✅ Gemini AI initialized");
    return true;
  }

  async generateResponse(prompt) {
    if (!this.model) {
      return this.getMockResponse(prompt);
    }

    try {
      const result = await this.model.generateContent(prompt);
      return result.response.text();
    } catch (error) {
      console.error("LLM Error:", error.message);
      throw new Error("Failed to generate AI response");
    }
  }

  // Process prescription image with vision
  async analyzePrescriptionImage(imageBase64, mimeType = "image/jpeg") {
    if (!this.model) {
      return this.getMockOCRResult();
    }

    try {
      const visionModel = this.genAI.getGenerativeModel({
        model: this.modelName,
      });

      const result = await visionModel.generateContent([
        {
          inlineData: {
            mimeType,
            data: imageBase64,
          },
        },
        `Extract ALL text from this medical prescription image. Include:
- Doctor/Hospital name
- Patient details if visible
- Date
- All medicine names with dosages
- Any instructions or notes

Format the output as plain text, preserving the structure.
If handwritten, do your best to transcribe accurately.`,
      ]);

      return result.response.text();
    } catch (error) {
      console.error("Vision OCR Error:", error.message);
      throw new Error("Failed to extract text from image");
    }
  }

  // Explain prescription with health context
  async explainPrescription(ocrText, healthContext, language = "en") {
    const prompt = prescriptionPrompt.build(ocrText, healthContext, language);
    const response = await this.generateResponse(prompt);
    return this.parseJSON(response);
  }

  // Analyze symptoms with health context
  async analyzeSymptoms(symptoms, healthContext, language = "en") {
    const prompt = symptomPrompt.build(symptoms, healthContext, language);
    const response = await this.generateResponse(prompt);
    return this.parseJSON(response);
  }

  // Parse JSON from LLM response
  parseJSON(text) {
    // Extract JSON from markdown code blocks if present
    const jsonMatch = text.match(/```(?:json)?\s*([\s\S]*?)```/);
    const jsonStr = jsonMatch ? jsonMatch[1] : text;

    try {
      return JSON.parse(jsonStr.trim());
    } catch {
      // Return as raw text if JSON parsing fails
      return {
        rawText: text,
        parseError: true,
      };
    }
  }

  // Mock response for demo without API key
  getMockResponse(prompt) {
    return JSON.stringify({
      summary:
        "This is a demo response. Please set GEMINI_API_KEY for real AI responses.",
      disclaimer:
        "This is not medical advice. Please consult a healthcare provider.",
    });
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

// Singleton instance
const llmService = new LLMService();
llmService.initialize();

export default llmService;
