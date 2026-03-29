import express from "express";
import HealthMemory from "../models/HealthMemory.js";
import Prescription from "../models/Prescription.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

// @route   GET /api/health/memory
// @desc    Get user's health memory (recent records)
router.get("/memory", protect, async (req, res) => {
  try {
    const { type, limit = 20 } = req.query;

    const query = { user: req.user._id };
    if (type) {
      query.type = type;
    }

    const records = await HealthMemory.find(query)
      .sort({ recordDate: -1 })
      .limit(parseInt(limit));

    res.json({
      success: true,
      records,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch health memory",
    });
  }
});

// @route   POST /api/health/memory
// @desc    Add a health record manually
router.post("/memory", protect, async (req, res) => {
  try {
    const { type, title, description, data, tags } = req.body;

    const record = await HealthMemory.create({
      user: req.user._id,
      type,
      title,
      description,
      data,
      tags,
      source: "manual",
    });

    res.status(201).json({
      success: true,
      message: "Health record added",
      record,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to add health record",
    });
  }
});

// @route   GET /api/health/summary
// @desc    Get a comprehensive health summary
router.get("/summary", protect, async (req, res) => {
  try {
    // Get counts
    const [prescriptionCount, symptomCount, medicationCount] =
      await Promise.all([
        Prescription.countDocuments({ user: req.user._id }),
        HealthMemory.countDocuments({ user: req.user._id, type: "symptom" }),
        HealthMemory.countDocuments({ user: req.user._id, type: "medication" }),
      ]);

    // Get recent records
    const recentSymptoms = await HealthMemory.find({
      user: req.user._id,
      type: "symptom",
    })
      .sort({ recordDate: -1 })
      .limit(5);

    const recentMedications = await HealthMemory.find({
      user: req.user._id,
      type: "medication",
    })
      .sort({ recordDate: -1 })
      .limit(5);

    res.json({
      success: true,
      summary: {
        profile: {
          name: req.user.name,
          age: req.user.age,
          gender: req.user.gender,
          chronicConditions: req.user.chronicConditions,
          allergies: req.user.allergies,
        },
        counts: {
          prescriptions: prescriptionCount,
          symptoms: symptomCount,
          medications: medicationCount,
        },
        recent: {
          symptoms: recentSymptoms,
          medications: recentMedications,
        },
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch health summary",
    });
  }
});

// @route   DELETE /api/health/memory/:id
// @desc    Delete a health record
router.delete("/memory/:id", protect, async (req, res) => {
  try {
    const record = await HealthMemory.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!record) {
      return res.status(404).json({
        success: false,
        message: "Record not found",
      });
    }

    res.json({
      success: true,
      message: "Record deleted",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to delete record",
    });
  }
});

export default router;
