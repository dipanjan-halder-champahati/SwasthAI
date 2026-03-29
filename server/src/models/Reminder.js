import mongoose from "mongoose";

const reminderSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    medicineName: {
      type: String,
      required: true,
    },
    dosage: String,
    frequency: {
      type: String,
      enum: ["once_daily", "twice_daily", "thrice_daily", "custom"],
      required: true,
    },
    times: [
      {
        type: String, // HH:MM format
      },
    ],
    instructions: String,
    linkedPrescription: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Prescription",
    },
    startDate: {
      type: Date,
      default: Date.now,
    },
    endDate: Date,
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  },
);

// Index for active reminders
reminderSchema.index({ user: 1, isActive: 1 });

const Reminder = mongoose.model("Reminder", reminderSchema);

export default Reminder;
