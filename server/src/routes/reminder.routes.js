import express from "express";
import Reminder from "../models/Reminder.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

function getDefaultTimes(frequency) {
  switch (frequency) {
    case "twice_daily":
      return ["09:00", "21:00"];
    case "thrice_daily":
      return ["08:00", "14:00", "20:00"];
    case "custom":
      return ["09:00"];
    case "once_daily":
    default:
      return ["09:00"];
  }
}

function normalizeTimes(times, frequency) {
  if (!Array.isArray(times) || !times.length) {
    return getDefaultTimes(frequency);
  }

  return times
    .map((time) => String(time).trim())
    .filter(Boolean);
}

// @route   POST /reminders
// @desc    Create a new reminder
router.post("/", protect, async (req, res) => {
  try {
    const {
      medicineName,
      dosage,
      frequency,
      times,
      instructions,
      startDate,
      endDate,
    } = req.body;

    if (!medicineName || !frequency) {
      return res.status(400).json({
        success: false,
        message: "Medicine name and frequency are required",
      });
    }

    const reminder = await Reminder.create({
      user: req.user._id,
      medicineName: medicineName.trim(),
      dosage: typeof dosage === "string" ? dosage.trim() : dosage,
      frequency,
      times: normalizeTimes(times, frequency),
      instructions:
        typeof instructions === "string" ? instructions.trim() : instructions,
      startDate: startDate ? new Date(startDate) : new Date(),
      endDate: endDate ? new Date(endDate) : null,
      isActive: true,
    });

    res.status(201).json({
      success: true,
      message: "Reminder created successfully",
      reminder,
    });
  } catch (error) {
    console.error("Create reminder error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to create reminder",
    });
  }
});

// @route   GET /reminders
// @desc    Get all reminders for user
router.get("/", protect, async (req, res) => {
  try {
    const reminders = await Reminder.find({ user: req.user._id }).sort({
      createdAt: -1,
    });

    res.json({
      success: true,
      reminders,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch reminders",
    });
  }
});

// @route   GET /reminders/today
// @desc    Get today's upcoming reminders
router.get("/today", protect, async (req, res) => {
  try {
    const now = new Date();
    const currentTime = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;

    const reminders = await Reminder.find({
      user: req.user._id,
      isActive: true,
      startDate: { $lte: now },
      $or: [{ endDate: { $gte: now } }, { endDate: null }],
    }).sort({ "times.0": 1 });

    // Filter reminders that have upcoming times today
    const upcomingReminders = reminders.filter((r) =>
      r.times.some((t) => t >= currentTime),
    );

    res.json({
      success: true,
      reminders: upcomingReminders,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch today's reminders",
    });
  }
});

// @route   PUT /reminders/:id
// @desc    Update a reminder
router.put("/:id", protect, async (req, res) => {
  try {
    const {
      medicineName,
      dosage,
      frequency,
      times,
      instructions,
      isActive,
      endDate,
    } = req.body;

    const updates = {};

    if (typeof medicineName === "string" && medicineName.trim()) {
      updates.medicineName = medicineName.trim();
    }

    if (dosage !== undefined) {
      updates.dosage = typeof dosage === "string" ? dosage.trim() : dosage;
    }

    if (frequency !== undefined) {
      updates.frequency = frequency;
    }

    if (times !== undefined || frequency !== undefined) {
      updates.times = normalizeTimes(
        times,
        frequency || undefined,
      );
    }

    if (instructions !== undefined) {
      updates.instructions =
        typeof instructions === "string" ? instructions.trim() : instructions;
    }

    if (isActive !== undefined) {
      updates.isActive = Boolean(isActive);
    }

    if (endDate !== undefined) {
      updates.endDate = endDate ? new Date(endDate) : null;
    }

    const reminder = await Reminder.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      updates,
      { new: true, runValidators: true },
    );

    if (!reminder) {
      return res.status(404).json({
        success: false,
        message: "Reminder not found",
      });
    }

    res.json({
      success: true,
      message: "Reminder updated successfully",
      reminder,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update reminder",
    });
  }
});

// @route   DELETE /reminders/:id
// @desc    Delete a reminder
router.delete("/:id", protect, async (req, res) => {
  try {
    const reminder = await Reminder.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!reminder) {
      return res.status(404).json({
        success: false,
        message: "Reminder not found",
      });
    }

    res.json({
      success: true,
      message: "Reminder deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to delete reminder",
    });
  }
});

export default router;
