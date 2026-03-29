import express from "express";
import HealthMemory from "../models/HealthMemory.js";
import { protect, optionalAuth } from "../middleware/auth.js";
import aiService from "../services/ai.service.js";

const router = express.Router();

// Emergency keywords that trigger urgent response
const EMERGENCY_KEYWORDS = [
  "chest pain",
  "heart attack",
  "can't breathe",
  "difficulty breathing",
  "severe bleeding",
  "unconscious",
  "seizure",
  "stroke",
  "paralysis",
  "suicidal",
  "want to die",
  "overdose",
  "poisoning",
  "सीने में दर्द",
  "सांस नहीं",
  "बेहोश", // Hindi
  "বুকে ব্যথা",
  "শ্বাস",
  "অজ্ঞান", // Bengali
];

// Check for emergency symptoms
const checkEmergency = (symptoms) => {
  const lowerSymptoms = symptoms.toLowerCase();
  return EMERGENCY_KEYWORDS.some((keyword) =>
    lowerSymptoms.includes(keyword.toLowerCase()),
  );
};

function splitCsvValues(value) {
  if (!value || typeof value !== "string") {
    return [];
  }

  return value
    .split(",")
    .map((entry) => entry.trim())
    .filter(Boolean);
}

// @route   POST /symptoms/check
// @desc    Analyze symptoms using AI
router.post("/check", optionalAuth, async (req, res) => {
  try {
    const { symptoms, language = "en" } = req.body;

    if (!symptoms || symptoms.trim().length === 0) {
      return res.status(400).json({
        success: false,
        message: "Please describe your symptoms",
      });
    }

    // Check for emergency
    const isEmergency = checkEmergency(symptoms);

    // Get health context
    const healthContext = req.user
      ? {
          chronicConditions: req.user.chronicConditions || [],
          allergies: req.user.allergies || [],
          age: req.user.age,
          gender: req.user.gender,
          currentMedications: [],
        }
      : {
          chronicConditions: splitCsvValues(req.body.chronicConditions),
          allergies: splitCsvValues(req.body.allergies),
          age: req.body.age,
          gender: req.body.gender,
          currentMedications: [],
        };

    // If user is authenticated, get recent medications from health memory
    if (req.user) {
      const recentMeds = await HealthMemory.find({
        user: req.user._id,
        type: "medication",
        recordDate: { $gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) },
      }).limit(10);

      healthContext.currentMedications = recentMeds.map((m) => m.title);
    }

    // Generate AI analysis
    console.log("Analyzing symptoms:", symptoms);
    const analysisResult = await aiService.analyzeSymptoms(
      symptoms,
      healthContext,
      language,
    );
    let analysis = analysisResult.data;

    if (!analysis || analysis.parseError) {
      return res.status(502).json({
        success: false,
        message: "AI returned an invalid symptom analysis. Please try again.",
        data: {
          rawText: analysis?.rawText,
        },
      });
    }

    // Override urgency if emergency detected
    if (isEmergency) {
      analysis.urgencyLevel = "emergency";
      analysis.urgencyExplanation =
        language === "hi"
          ? "यह एक मेडिकल इमरजेंसी हो सकती है। कृपया तुरंत 108 पर कॉल करें या नजदीकी अस्पताल जाएं।"
          : language === "bn"
            ? "এটি একটি মেডিকেল ইমার্জেন্সি হতে পারে। অনুগ্রহ করে অবিলম্বে 108 এ কল করুন বা নিকটতম হাসপাতালে যান।"
            : "This may be a medical emergency. Please call 108 immediately or go to the nearest hospital.";

      analysis.immediateAdvice = analysis.immediateAdvice || [];
      analysis.immediateAdvice.unshift(
        language === "hi"
          ? "तुरंत इमरजेंसी सेवाओं को कॉल करें (108)"
          : language === "bn"
            ? "অবিলম্বে ইমার্জেন্সি সার্ভিসে কল করুন (108)"
            : "Call emergency services immediately (108)",
      );
    }

    // Save to health memory if authenticated
    let record = null;
    if (req.user && analysisResult.mode === "live") {
      record = await HealthMemory.create({
        user: req.user._id,
        type: "symptom",
        title: symptoms.substring(0, 100),
        description:
          analysis.urgencyExplanation
          || analysis.possibleCauses?.[0]?.explanation
          || "Symptom analysis",
        data: {
          symptoms,
          urgencyLevel: analysis.urgencyLevel,
          analysis,
        },
        source: "symptom_check",
      });
    }

    res.json({
      success: true,
      message: "Symptoms analyzed",
      data: {
        isEmergency,
        analysis,
        record,
        meta: {
          aiMode: analysisResult.mode,
          fallbackReason: analysisResult.fallbackReason,
        },
      },
    });
  } catch (error) {
    console.error("Symptom analysis error:", error);
    res.status(500).json({
      success: false,
      message: error.message || "Failed to analyze symptoms",
    });
  }
});

// @route   GET /symptoms/history
// @desc    Get user's symptom check history
router.get("/history", protect, async (req, res) => {
  try {
    const symptoms = await HealthMemory.find({
      user: req.user._id,
      type: "symptom",
    })
      .sort({ recordDate: -1 })
      .limit(20);

    res.json({
      success: true,
      symptoms,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch symptom history",
    });
  }
});

export default router;
