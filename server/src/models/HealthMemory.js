import mongoose from "mongoose";

const healthMemorySchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    type: {
      type: String,
      enum: [
        "symptom",
        "medication",
        "condition",
        "allergy",
        "vitals",
        "prescription",
      ],
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
    description: String,
    data: {
      type: mongoose.Schema.Types.Mixed,
    },
    tags: [String],
    source: {
      type: String,
      enum: ["manual", "prescription_ocr", "symptom_check", "import"],
      default: "manual",
    },
    linkedPrescription: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Prescription",
    },
    recordDate: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  },
);

// Index for efficient querying
healthMemorySchema.index({ user: 1, type: 1, recordDate: -1 });

const HealthMemory = mongoose.model("HealthMemory", healthMemorySchema);

export default HealthMemory;
