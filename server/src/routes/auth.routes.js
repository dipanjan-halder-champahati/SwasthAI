import express from "express";
import User from "../models/User.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();
const clerkManagedMessage =
  "Authentication is handled by Clerk on the frontend. Use the embedded /login or /signup page in the client app.";

function normalizeStringList(values) {
  const seenValues = new Set();

  return values.reduce((uniqueValues, value) => {
    if (typeof value !== "string") {
      return uniqueValues;
    }

    const trimmedValue = value.trim();
    const normalizedValue = trimmedValue.toLowerCase();

    if (!trimmedValue || seenValues.has(normalizedValue)) {
      return uniqueValues;
    }

    seenValues.add(normalizedValue);
    uniqueValues.push(trimmedValue);
    return uniqueValues;
  }, []);
}

// @route   POST /api/auth/signup
// @desc    Clerk owns signup
router.post("/signup", (req, res) => {
  res.status(410).json({
    success: false,
    message: clerkManagedMessage,
  });
});

// @route   POST /api/auth/login
// @desc    Clerk owns login
router.post("/login", (req, res) => {
  res.status(410).json({
    success: false,
    message: clerkManagedMessage,
  });
});

// @route   GET /api/auth/profile
// @desc    Get current user profile
router.get("/profile", protect, async (req, res) => {
  res.json({
    success: true,
    user: req.user,
  });
});

// @route   PUT /api/auth/profile
// @desc    Update user profile
router.put("/profile", protect, async (req, res) => {
  try {
    const {
      name,
      phone,
      age,
      gender,
      chronicConditions,
      allergies,
      language,
      profileIntakeCompleted,
    } = req.body;
    const updates = {};
    const fieldsToUnset = {};

    if (typeof name === "string") {
      const trimmedName = name.trim();

      if (trimmedName) {
        updates.name = trimmedName;
      }
    }

    if (typeof phone === "string") {
      updates.phone = phone.trim();
    }

    if (age !== undefined) {
      const parsedAge = Number(age);

      if (Number.isFinite(parsedAge) && parsedAge > 0) {
        updates.age = parsedAge;
      } else {
        fieldsToUnset.age = 1;
      }
    }

    if (gender !== undefined) {
      if (typeof gender === "string" && gender.trim()) {
        updates.gender = gender.trim();
      } else {
        fieldsToUnset.gender = 1;
      }
    }

    if (Array.isArray(chronicConditions)) {
      updates.chronicConditions = normalizeStringList(chronicConditions);
    }

    if (Array.isArray(allergies)) {
      updates.allergies = normalizeStringList(allergies);
    }

    if (typeof language === "string") {
      if (language.trim()) {
        updates["preferences.language"] = language.trim();
      } else {
        fieldsToUnset["preferences.language"] = 1;
      }
    }

    if (typeof profileIntakeCompleted === "boolean") {
      updates["preferences.profileIntakeCompleted"] = profileIntakeCompleted;
    }

    const updateDocument = {};

    if (Object.keys(updates).length > 0) {
      updateDocument.$set = updates;
    }

    if (Object.keys(fieldsToUnset).length > 0) {
      updateDocument.$unset = fieldsToUnset;
    }

    const user = await User.findByIdAndUpdate(
      req.user._id,
      Object.keys(updateDocument).length > 0 ? updateDocument : updates,
      { new: true, runValidators: true },
    );

    res.json({
      success: true,
      message: "Profile updated successfully",
      user,
    });
  } catch (error) {
    console.error("Profile update error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to update profile",
    });
  }
});

export default router;
