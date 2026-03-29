import express from "express";
import Prescription from "../models/Prescription.js";
import HealthMemory from "../models/HealthMemory.js";
import { protect, optionalAuth } from "../middleware/auth.js";
import { memoryUpload } from "../middleware/upload.js";
import aiService from "../services/ai.service.js";

const router = express.Router();

function splitCsvValues(value) {
  if (!value || typeof value !== "string") {
    return [];
  }

  return value
    .split(",")
    .map((entry) => entry.trim())
    .filter(Boolean);
}

// @route   POST /prescription/analyze
// @desc    Upload prescription image, run OCR and explain
router.post(
  "/analyze",
  optionalAuth,
  memoryUpload.single("image"),
  async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({
          success: false,
          message: "No image uploaded",
        });
      }

      const imageBase64 = req.file.buffer.toString("base64");
      const mimeType = req.file.mimetype;

      const healthContext = req.user
        ? {
            chronicConditions: req.user.chronicConditions || [],
            allergies: req.user.allergies || [],
            age: req.user.age,
            gender: req.user.gender,
          }
        : {
            chronicConditions: splitCsvValues(req.body.chronicConditions),
            allergies: splitCsvValues(req.body.allergies),
            age: req.body.age,
            gender: req.body.gender,
          };

      const language =
        req.body.language || req.user?.preferences?.language || "en";

      console.log("Processing prescription image with OCR...");
      const ocrResult = await aiService.analyzePrescriptionImage(
        imageBase64,
        mimeType,
      );
      const ocrText = ocrResult.data;

      if (
        !ocrText
        && ocrResult.mode === "mock"
        && ocrResult.fallbackReason !== "not_configured"
      ) {
        return res.status(503).json({
          success: false,
          message:
            "Live prescription OCR is temporarily unavailable. Please try again shortly.",
          data: {
            meta: {
              aiMode: ocrResult.mode,
              ocrMode: ocrResult.mode,
              fallbackReason: ocrResult.fallbackReason,
              ocrModel: ocrResult.modelName,
            },
          },
        });
      }

      console.log("Generating prescription explanation...");
      const explanationResult = await aiService.explainPrescription(
        ocrText,
        healthContext,
        language,
      );
      const explanation = explanationResult.data;
      const aiMode =
        ocrResult.mode === "live" && explanationResult.mode === "live"
          ? "live"
          : "mock";
      const fallbackReason =
        ocrResult.fallbackReason || explanationResult.fallbackReason || null;

      if (!explanation || explanation.parseError) {
        return res.status(502).json({
          success: false,
          message: "AI returned an invalid prescription analysis. Please try again.",
          data: {
            ocrText,
            rawText: explanation?.rawText,
          },
        });
      }

      let prescription = null;
      if (req.user && aiMode === "live") {
        prescription = await Prescription.create({
          user: req.user._id,
          rawOcrText: ocrText,
          llmExplanation: explanation,
          sourceImage: {
            originalName: req.file.originalname,
            mimeType,
            fileSize: req.file.size,
          },
          status: "explained",
        });

        if (Array.isArray(explanation.medicines) && explanation.medicines.length) {
          const healthRecords = explanation.medicines.map((med) => ({
            user: req.user._id,
            type: "medication",
            title: med.name || "Unknown Medicine",
            description: med.purpose,
            data: {
              dosage: med.dosage,
              howToTake: med.howToTake,
              duration: med.duration,
            },
            source: "prescription_ocr",
            linkedPrescription: prescription._id,
          }));

          await HealthMemory.insertMany(healthRecords);
        }
      }

      res.json({
        success: true,
        message: "Prescription analyzed successfully",
        data: {
          prescriptionId: prescription?._id,
          ocrText,
          explanation,
          prescription,
          meta: {
            aiMode,
            ocrMode: ocrResult.mode,
            explanationMode: explanationResult.mode,
            fallbackReason,
            ocrModel: ocrResult.modelName,
            explanationModel: explanationResult.modelName,
          },
        },
      });
    } catch (error) {
      console.error("Prescription analysis error:", error);
      res.status(500).json({
        success: false,
        message: error.message || "Failed to analyze prescription",
      });
    }
  },
);

// @route   GET /prescription/history
// @desc    Get user's prescription history
router.get("/history", protect, async (req, res) => {
  try {
    const prescriptions = await Prescription.find({ user: req.user._id })
      .sort({ createdAt: -1 })
      .limit(20);

    res.json({
      success: true,
      prescriptions,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch prescription history",
    });
  }
});

// @route   GET /prescription/:id
// @desc    Get single prescription
router.get("/:id", protect, async (req, res) => {
  try {
    const prescription = await Prescription.findOne({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!prescription) {
      return res.status(404).json({
        success: false,
        message: "Prescription not found",
      });
    }

    res.json({
      success: true,
      prescription,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch prescription",
    });
  }
});

export default router;
