import mongoose from "mongoose";

const medicineSchema = new mongoose.Schema(
  {
    name: String,
    genericName: String,
    dosage: String,
    frequency: String,
    duration: String,
    timing: String,
    purpose: String,
    howToTake: String,
    sideEffects: [String],
    precautions: [String],
  },
  { _id: false },
);

const prescriptionSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    imageUrl: String,
    sourceImage: {
      originalName: String,
      mimeType: String,
      fileSize: Number,
    },
    rawOcrText: String,
    structuredData: {
      doctorName: String,
      hospitalName: String,
      date: Date,
      diagnosis: String,
      medicines: [medicineSchema],
      instructions: [String],
    },
    llmExplanation: {
      summary: String,
      medicines: [medicineSchema],
      generalAdvice: String,
      generalInstructions: [String],
      warnings: [String],
      warningsForPatient: [String],
      disclaimer: String,
    },
    translatedExplanation: {
      language: String,
      content: mongoose.Schema.Types.Mixed,
    },
    status: {
      type: String,
      enum: ["uploaded", "ocr_processed", "explained", "error"],
      default: "uploaded",
    },
  },
  {
    timestamps: true,
  },
);

const Prescription = mongoose.model("Prescription", prescriptionSchema);

export default Prescription;
