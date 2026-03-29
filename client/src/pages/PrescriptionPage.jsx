import { useEffect, useRef, useState } from "react";
import {
  Camera,
  Upload,
  Loader2,
  Volume2,
  Save,
  ChevronDown,
  ChevronUp,
  AlertTriangle,
  FileText,
  Pill,
  Clock,
  Shield,
} from "lucide-react";
import toast from "react-hot-toast";
import { useLanguage } from "../context/LanguageContext";
import { useAuth } from "../context/AuthContext";
import { useHealth } from "../context/HealthContext";
import { prescriptionAPI } from "../services/api";
import { getAiFallbackToast } from "../utils/aiFallback";

const prescriptionCopy = {
  en: {
    subtitle: "Take a photo or upload an image",
    selectImageFirst: "Please select an image first",
    analysisSuccess: "Prescription analyzed successfully!",
    demoSuccess: "Demo prescription analyzed.",
    speaking: "Reading the prescription aloud",
    speechNotSupported: "Text-to-speech is not supported in this browser",
    saveSuccess: "Saved to Health Memory!",
    retake: "Retake",
    analyzeWithAi: "Analyze with AI",
    loadingTitle: "Analyzing prescription",
    loadingDescription:
      "Our AI is reading the prescription and simplifying the medicine instructions.",
    summaryTitle: "AI summary",
    warningsTitle: "Important warnings",
    captureError: "Unable to capture the photo right now",
    analysisFailed: "Failed to analyze prescription",
    historyTitle: "Prescription history",
    historyDescription:
      "Review earlier prescription analyses and medicine guidance.",
    savedCount: (count) => `${count} saved`,
    historyCardTitle: (index) => `Prescription #${index}`,
    medicinesCount: (count) => `${count} medicines`,
    historySummaryFallback: "Prescription analysis saved to your history.",
    generalInstructions: "General instructions",
    ocrText: "OCR text",
    noHistoryTitle: "No prescription history yet",
    noHistoryDescription:
      "Analyze a prescription to keep its explanation and medicine details here.",
  },
  hi: {
    subtitle: "फोटो लें या इमेज अपलोड करें",
    selectImageFirst: "कृपया पहले एक इमेज चुनें",
    analysisSuccess: "पर्ची का विश्लेषण सफल रहा!",
    demoSuccess: "डेमो पर्ची का विश्लेषण दिखाया गया है।",
    speaking: "पर्ची को आवाज़ में पढ़ा जा रहा है",
    speechNotSupported: "इस ब्राउज़र में टेक्स्ट-टू-स्पीच उपलब्ध नहीं है",
    saveSuccess: "हेल्थ मेमोरी में सहेज दिया गया!",
    retake: "दोबारा लें",
    analyzeWithAi: "AI से विश्लेषण करें",
    loadingTitle: "पर्ची का विश्लेषण हो रहा है",
    loadingDescription:
      "हमारा AI पर्ची पढ़कर दवा निर्देशों को आसान भाषा में समझा रहा है।",
    summaryTitle: "AI सारांश",
    warningsTitle: "महत्वपूर्ण चेतावनियां",
    captureError: "अभी फ़ोटो कैप्चर नहीं की जा सकी",
    analysisFailed: "पर्ची का विश्लेषण नहीं हो सका",
    historyTitle: "पर्ची इतिहास",
    historyDescription:
      "पहले के पर्ची विश्लेषण और दवा मार्गदर्शन की समीक्षा करें।",
    savedCount: (count) => `${count} सेव`,
    historyCardTitle: (index) => `पर्ची #${index}`,
    medicinesCount: (count) => `${count} दवाएं`,
    historySummaryFallback: "पर्ची का विश्लेषण आपके इतिहास में सेव है।",
    generalInstructions: "सामान्य निर्देश",
    ocrText: "OCR टेक्स्ट",
    noHistoryTitle: "अभी तक कोई पर्ची इतिहास नहीं है",
    noHistoryDescription:
      "यहाँ उसकी जानकारी रखने के लिए किसी पर्ची का विश्लेषण करें।",
  },
  bn: {
    subtitle: "ছবি তুলুন বা একটি ইমেজ আপলোড করুন",
    selectImageFirst: "অনুগ্রহ করে আগে একটি ইমেজ নির্বাচন করুন",
    analysisSuccess: "প্রেসক্রিপশন সফলভাবে বিশ্লেষণ করা হয়েছে!",
    demoSuccess: "ডেমো প্রেসক্রিপশনের বিশ্লেষণ দেখানো হয়েছে।",
    speaking: "প্রেসক্রিপশনটি পড়ে শোনানো হচ্ছে",
    speechNotSupported: "এই ব্রাউজারে টেক্সট-টু-স্পিচ সমর্থিত নয়",
    saveSuccess: "হেলথ মেমরিতে সংরক্ষণ করা হয়েছে!",
    retake: "আবার তুলুন",
    analyzeWithAi: "AI দিয়ে বিশ্লেষণ করুন",
    loadingTitle: "প্রেসক্রিপশন বিশ্লেষণ হচ্ছে",
    loadingDescription:
      "আমাদের AI প্রেসক্রিপশন পড়ে ওষুধের নির্দেশনাগুলো সহজভাবে বোঝাচ্ছে।",
    summaryTitle: "AI সারাংশ",
    warningsTitle: "গুরুত্বপূর্ণ সতর্কতা",
    captureError: "এখনই ছবি তোলা যাচ্ছে না",
    analysisFailed: "প্রেসক্রিপশন বিশ্লেষণ করা যায়নি",
    historyTitle: "প্রেসক্রিপশন ইতিহাস",
    historyDescription:
      "আগের প্রেসক্রিপশন বিশ্লেষণ ও ওষুধ নির্দেশনা দেখে নিন।",
    savedCount: (count) => `${count}টি সেভ করা`,
    historyCardTitle: (index) => `প্রেসক্রিপশন #${index}`,
    medicinesCount: (count) => `${count}টি ওষুধ`,
    historySummaryFallback: "প্রেসক্রিপশন বিশ্লেষণ আপনার ইতিহাসে সেভ আছে।",
    generalInstructions: "সাধারণ নির্দেশনা",
    ocrText: "OCR টেক্সট",
    noHistoryTitle: "এখনও কোনও প্রেসক্রিপশন ইতিহাস নেই",
    noHistoryDescription:
      "এর ব্যাখ্যা ও ওষুধের তথ্য এখানে রাখতে একটি প্রেসক্রিপশন বিশ্লেষণ করুন।",
  },
};

function getPrescriptionCopy(language) {
  return prescriptionCopy[language] || prescriptionCopy.en;
}

function getFallbackPrescription(language, disclaimerText) {
  const localizedByLanguage = {
    en: {
      summary:
        "This prescription appears to manage fever, allergy symptoms, and vitamin D deficiency. Take the medicines exactly as directed by your doctor.",
      paracetamolPurpose: "Helps reduce fever and mild body pain.",
      paracetamolHowToTake:
        "Take 1 tablet every 6 hours if needed. It may be taken with or without food.",
      cetirizinePurpose: "Helps with allergy symptoms such as runny nose and itching.",
      cetirizineHowToTake:
        "Take 1 tablet at night. It can make some people sleepy.",
      vitaminPurpose: "Supports treatment of vitamin D deficiency and bone health.",
      vitaminHowToTake:
        "Take 1 sachet once a week with milk or food for better absorption.",
      warnings: [
        "If you have diabetes, monitor your blood sugar while you are unwell.",
        "If you have a penicillin allergy, these listed medicines are usually unrelated, but still confirm with your doctor.",
      ],
    },
    hi: {
      summary:
        "यह पर्ची बुखार, एलर्जी के लक्षण और विटामिन D की कमी के लिए लग रही है। दवाएं डॉक्टर के निर्देश के अनुसार ही लें।",
      paracetamolPurpose: "बुखार और हल्के शरीर दर्द को कम करने में मदद करती है।",
      paracetamolHowToTake:
        "जरूरत होने पर हर 6 घंटे में 1 टैबलेट लें। इसे भोजन के साथ या बिना भोजन के लिया जा सकता है।",
      cetirizinePurpose: "एलर्जी, नाक बहना और खुजली जैसे लक्षणों में मदद करती है।",
      cetirizineHowToTake:
        "रात में 1 टैबलेट लें। इससे कुछ लोगों को नींद आ सकती है।",
      vitaminPurpose: "विटामिन D की कमी और हड्डियों के स्वास्थ्य में मदद करती है।",
      vitaminHowToTake:
        "बेहतर अवशोषण के लिए दूध या भोजन के साथ हफ्ते में 1 सैशे लें।",
      warnings: [
        "यदि आपको डायबिटीज है, तबीयत खराब होने पर ब्लड शुगर पर नज़र रखें।",
        "यदि आपको पेनिसिलिन से एलर्जी है, तो भी इन दवाओं को लेने से पहले डॉक्टर से पुष्टि करें।",
      ],
    },
    bn: {
      summary:
        "এই প্রেসক্রিপশনটি জ্বর, অ্যালার্জির লক্ষণ এবং ভিটামিন D-এর ঘাটতির জন্য হতে পারে। ওষুধগুলো চিকিৎসকের নির্দেশ মতোই নিন।",
      paracetamolPurpose: "জ্বর এবং হালকা শরীরের ব্যথা কমাতে সাহায্য করে।",
      paracetamolHowToTake:
        "প্রয়োজন হলে প্রতি ৬ ঘণ্টা অন্তর ১টি ট্যাবলেট নিন। খাবারের সঙ্গে বা ছাড়াও নেওয়া যায়।",
      cetirizinePurpose: "অ্যালার্জি, নাক দিয়ে পানি পড়া এবং চুলকানিতে সাহায্য করে।",
      cetirizineHowToTake:
        "রাতে ১টি ট্যাবলেট নিন। কিছু মানুষের ঘুম পেতে পারে।",
      vitaminPurpose: "ভিটামিন D-এর ঘাটতি ও হাড়ের স্বাস্থ্যে সাহায্য করে।",
      vitaminHowToTake:
        "ভালোভাবে শোষণের জন্য সপ্তাহে ১টি স্যাশে দুধ বা খাবারের সঙ্গে নিন।",
      warnings: [
        "আপনার ডায়াবেটিস থাকলে অসুস্থ অবস্থায় ব্লাড সুগার নজরে রাখুন।",
        "পেনিসিলিনে অ্যালার্জি থাকলে এই ওষুধগুলো নেওয়ার আগে চিকিৎসকের সঙ্গে মিলিয়ে নিন।",
      ],
    },
  };
  const localized = localizedByLanguage[language] || localizedByLanguage.en;

  return {
    ocrText: `Dr. Demo Clinic\nDate: ${new Date().toLocaleDateString()}\n\nRx:\n1. Paracetamol 500mg - 1 tablet every 6 hours\n2. Cetirizine 10mg - 1 tablet at night\n3. Vitamin D3 60000 IU - 1 sachet weekly`,
    explanation: {
      summary: localized.summary,
      medicines: [
        {
          name: "Paracetamol 500mg",
          genericName: "Acetaminophen",
          purpose: localized.paracetamolPurpose,
          dosage: "1 tablet (500mg)",
          howToTake: localized.paracetamolHowToTake,
          duration: "3-5 days or until symptoms improve",
          sideEffects: ["Rare at normal doses", "May affect the liver if overdosed"],
          precautions: [
            "Do not exceed 4 tablets in one day",
            "Avoid alcohol while taking this medicine",
          ],
        },
        {
          name: "Cetirizine 10mg",
          genericName: "Cetirizine Hydrochloride",
          purpose: localized.cetirizinePurpose,
          dosage: "1 tablet (10mg)",
          howToTake: localized.cetirizineHowToTake,
          duration: "As needed for allergy symptoms",
          sideEffects: ["Drowsiness", "Dry mouth"],
          precautions: ["Avoid driving after taking", "Avoid alcohol if possible"],
        },
        {
          name: "Vitamin D3 60000 IU",
          genericName: "Cholecalciferol",
          purpose: localized.vitaminPurpose,
          dosage: "1 sachet (60000 IU)",
          howToTake: localized.vitaminHowToTake,
          duration: "8-12 weeks as prescribed",
          sideEffects: ["Usually none at prescribed doses"],
          precautions: ["Take with food for better absorption"],
        },
      ],
      warningsForPatient: localized.warnings,
      disclaimer: disclaimerText,
    },
  };
}

export default function PrescriptionPage() {
  const { t, currentLanguage, speechLocale, displayLocale } = useLanguage();
  const { user } = useAuth();
  const { addPrescription, prescriptions } = useHealth();
  const copy = getPrescriptionCopy(currentLanguage);
  const medicineTones = [
    "from-teal-700 to-teal-500",
    "from-sky-600 to-sky-500",
    "from-amber-500 to-orange-400",
  ];

  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [expandedMedicine, setExpandedMedicine] = useState(null);
  const [savedToMemory, setSavedToMemory] = useState(false);
  const [showCamera, setShowCamera] = useState(false);
  const [cameraLoading, setCameraLoading] = useState(false);
  const [cameraStream, setCameraStream] = useState(null);
  const [expandedHistoryId, setExpandedHistoryId] = useState(null);

  const fileInputRef = useRef(null);
  const cameraFallbackInputRef = useRef(null);
  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    return () => {
      if (imagePreview) {
        URL.revokeObjectURL(imagePreview);
      }
    };
  }, [imagePreview]);

  useEffect(() => {
    if (!showCamera || typeof document === "undefined") {
      return undefined;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [showCamera]);

  useEffect(() => {
    if (!cameraStream || !videoRef.current) {
      return undefined;
    }

    videoRef.current.srcObject = cameraStream;

    return () => {
      if (videoRef.current?.srcObject === cameraStream) {
        videoRef.current.srcObject = null;
      }
    };
  }, [cameraStream]);

  useEffect(() => {
    return () => {
      cameraStream?.getTracks().forEach((track) => track.stop());
    };
  }, [cameraStream]);

  const formatDate = (dateString) =>
    new Intl.DateTimeFormat(displayLocale, {
      day: "numeric",
      month: "short",
      year: "numeric",
    }).format(new Date(dateString));

  const closeCamera = () => {
    cameraStream?.getTracks().forEach((track) => track.stop());
    setCameraStream(null);
    setShowCamera(false);
    setCameraLoading(false);
  };

  const applySelectedImage = (file) => {
    if (file) {
      if (imagePreview) {
        URL.revokeObjectURL(imagePreview);
      }

      setImage(file);
      setImagePreview(URL.createObjectURL(file));
      setResult(null);
      setSavedToMemory(false);
    }
  };

  const handleImageSelect = (e) => {
    const file = e.target.files?.[0];
    applySelectedImage(file);
    e.target.value = "";
  };

  const openCamera = async () => {
    if (!navigator.mediaDevices?.getUserMedia) {
      toast.error(t("camera_access_error"));
      cameraFallbackInputRef.current?.click();
      return;
    }

    setCameraLoading(true);

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: { ideal: "environment" },
        },
        audio: false,
      });

      setCameraStream(stream);
      setShowCamera(true);
    } catch (error) {
      console.error("Camera access error:", error);
      toast.error(t("camera_access_error"));
      cameraFallbackInputRef.current?.click();
    } finally {
      setCameraLoading(false);
    }
  };

  const captureFromCamera = async () => {
    const videoElement = videoRef.current;
    const canvasElement = canvasRef.current;

    if (!videoElement || !canvasElement || videoElement.readyState < 2) {
      toast.error(t("camera_loading"));
      return;
    }

    canvasElement.width = videoElement.videoWidth;
    canvasElement.height = videoElement.videoHeight;

    const context = canvasElement.getContext("2d");

    if (!context) {
      toast.error(copy.captureError);
      return;
    }

    context.drawImage(videoElement, 0, 0, canvasElement.width, canvasElement.height);

    const blob = await new Promise((resolve) => {
      canvasElement.toBlob(resolve, "image/jpeg", 0.92);
    });

    if (!blob) {
      toast.error(copy.captureError);
      return;
    }

    applySelectedImage(
      new File([blob], `prescription-${Date.now()}.jpg`, {
        type: "image/jpeg",
      }),
    );
    closeCamera();
  };

  const analyzeImage = async () => {
    if (!image) {
      toast.error(copy.selectImageFirst);
      return;
    }

    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("image", image);
      formData.append("language", currentLanguage);

      if (!user?.chronicConditions) {
        formData.append("chronicConditions", "Diabetes,Hypertension");
        formData.append("allergies", "Penicillin");
      }

      const response = await prescriptionAPI.analyze(formData);
      const nextResult = response.data.data;

      setResult(nextResult);
      setExpandedMedicine(null);
      setSavedToMemory(Boolean(nextResult.prescriptionId));

      if (nextResult.prescription || nextResult.explanation) {
        addPrescription({
          ...(nextResult.prescription || {}),
          rawOcrText: nextResult.ocrText,
          ocrText: nextResult.ocrText,
          explanation: nextResult.explanation,
          llmExplanation:
            nextResult.prescription?.llmExplanation || nextResult.explanation,
        });
      }

      if (nextResult.meta?.aiMode === "mock") {
        toast(getAiFallbackToast(nextResult.meta?.fallbackReason), {
          icon: "!",
        });
      } else {
        toast.success(copy.analysisSuccess);
      }
    } catch (error) {
      console.error("Analysis error:", error);
      setResult(null);
      setSavedToMemory(false);
      toast.error(
        error.response?.data?.message || copy.analysisFailed,
      );
    }

    setLoading(false);
  };

  const speakText = (text) => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = speechLocale;
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
      toast.success(copy.speaking);
    } else {
      toast.error(copy.speechNotSupported);
    }
  };

  const saveToMemory = () => {
    if (savedToMemory) {
      toast.success(copy.saveSuccess);
      return;
    }

    if (result?.prescription) {
      addPrescription({
        ...result.prescription,
        rawOcrText: result.ocrText,
        ocrText: result.ocrText,
        explanation: result.explanation,
        llmExplanation: result.prescription?.llmExplanation || result.explanation,
      });
      setSavedToMemory(true);
      toast.success(copy.saveSuccess);
    }
  };

  const toggleMedicine = (index) => {
    setExpandedMedicine(expandedMedicine === index ? null : index);
  };

  return (
    <div className="mx-auto max-w-2xl space-y-6 pb-8">
      {/* Header */}
      <div className="section-entrance-soft flex items-center gap-3 pt-2">
        <div className="icon-badge h-12 w-12 rounded-2xl">
          <FileText size={24} className="text-white" />
        </div>
        <div>
          <h1 className="page-title">{t("upload_prescription")}</h1>
          <p className="page-subtitle">{copy.subtitle}</p>
        </div>
      </div>

      {/* Upload Section */}
      {!imagePreview && !showCamera && (
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={openCamera}
            className="section-entrance surface-card flex h-28 flex-col items-center justify-center gap-3 p-4 text-center hover:border-teal-300/40 hover:bg-[var(--surface-highlight)]"
          >
            <div className="icon-badge h-12 w-12 rounded-2xl">
              {cameraLoading ? (
                <Loader2 size={24} className="animate-spin text-white" />
              ) : (
                <Camera size={24} className="text-white" />
              )}
            </div>
            <span className="text-sm font-semibold text-[var(--text-primary)]">{t("take_photo")}</span>
          </button>

          <button
            onClick={() => fileInputRef.current?.click()}
            className="section-entrance surface-card flex h-28 flex-col items-center justify-center gap-3 p-4 text-center hover:border-sky-300/40 hover:bg-[var(--surface-highlight)]"
            style={{ animationDelay: "80ms" }}
          >
            <div className="icon-badge-sky h-12 w-12 rounded-2xl">
              <Upload size={24} className="text-white" />
            </div>
            <span className="text-sm font-semibold text-[var(--text-primary)]">{t("choose_gallery")}</span>
          </button>

          <input
            ref={cameraFallbackInputRef}
            type="file"
            accept="image/*"
            capture="environment"
            onChange={handleImageSelect}
            className="hidden"
          />
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleImageSelect}
            className="hidden"
          />
        </div>
      )}

      {showCamera && (
        <div className="fixed inset-0 z-50 flex items-end bg-slate-950/70 p-3 backdrop-blur-md sm:items-center sm:justify-center sm:p-6">
          <div className="modal-sheet w-full max-w-lg space-y-4 pb-[calc(1.25rem+var(--safe-area-bottom))]">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="icon-badge h-10 w-10 rounded-xl">
                  <Camera size={18} className="text-white" />
                </div>
                <div>
                  <h2 className="section-title">{t("take_photo")}</h2>
                  <p className="text-sm text-[var(--text-secondary)]">
                    {cameraLoading ? t("camera_loading") : copy.subtitle}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={closeCamera}
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-color)] bg-[var(--surface-muted)] text-[var(--text-tertiary)] transition-all duration-300 hover:bg-[var(--surface-highlight)] hover:text-[var(--text-primary)]"
              >
                <ChevronDown size={18} className="rotate-45" />
              </button>
            </div>

            <div className="overflow-hidden rounded-[1.5rem] border border-[var(--border-color)] bg-slate-950">
              {cameraLoading || !cameraStream ? (
                <div className="flex h-72 items-center justify-center text-white">
                  <Loader2 size={30} className="animate-spin" />
                </div>
              ) : (
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  muted
                  className="h-[min(70vh,28rem)] w-full object-cover"
                />
              )}
            </div>

            <div className="flex flex-col-reverse gap-3 sm:flex-row">
              <button
                type="button"
                onClick={closeCamera}
                className="flex-1 rounded-2xl border border-[var(--border-color)] bg-[var(--surface-elevated)] px-4 py-3 font-semibold text-[var(--text-primary)] transition-all duration-300 hover:bg-[var(--surface-highlight)]"
              >
                {t("cancel")}
              </button>
              <button
                type="button"
                onClick={captureFromCamera}
                disabled={cameraLoading || !cameraStream}
                className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-teal-700 via-teal-500 to-sky-500 px-4 py-3 font-semibold text-white shadow-[0_20px_36px_-18px_rgba(14,165,164,0.48)] transition-all duration-300 hover:-translate-y-0.5 disabled:opacity-60"
              >
                <Camera size={18} />
                {t("capture_photo")}
              </button>
            </div>

            <canvas ref={canvasRef} className="hidden" />
          </div>
        </div>
      )}

      {/* Image Preview */}
      {imagePreview && !result && (
        <div className="section-entrance surface-card p-4">
          <div className="surface-panel mb-4 rounded-[1.4rem] p-2">
            <img
              src={imagePreview}
              alt="Prescription"
              className="w-full rounded-lg max-h-64 object-contain"
            />
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <button
              onClick={() => {
                setImagePreview(null);
                setImage(null);
                setResult(null);
                setSavedToMemory(false);
              }}
              className="flex-1 rounded-2xl border border-[var(--border-color)] bg-[var(--surface-elevated)] px-4 py-3 font-semibold text-[var(--text-primary)] transition-all duration-300 hover:bg-[var(--surface-highlight)]"
            >
              {copy.retake}
            </button>
            <button
              onClick={analyzeImage}
              disabled={loading}
              className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-teal-700 via-teal-500 to-sky-500 px-4 py-3 font-semibold text-white shadow-[0_20px_36px_-18px_rgba(14,165,164,0.48)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_24px_44px_-18px_rgba(14,165,164,0.54)] disabled:opacity-50"
            >
              {loading ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  {t("analyzing")}
                </>
              ) : (
                copy.analyzeWithAi
              )}
            </button>
          </div>
        </div>
      )}

      {/* Loading State */}
      {loading && (
        <div className="section-entrance surface-card p-8 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-[1.4rem] bg-[var(--surface-highlight)]">
            <Loader2 size={28} className="animate-spin text-[var(--brand-strong)]" />
          </div>
          <h3 className="section-title mb-1">{copy.loadingTitle}</h3>
          <p className="section-copy">{copy.loadingDescription}</p>
        </div>
      )}

      {/* Results */}
      {result && (
        <div className="space-y-4">
          {/* Summary Card */}
          <div className="section-entrance status-info" style={{ animationDelay: "40ms" }}>
            <div className="mb-2 flex items-start justify-between gap-4">
              <h2 className="font-bold text-[inherit]">{copy.summaryTitle}</h2>
              <button
                onClick={() => speakText(result.explanation?.summary || result.ocrText)}
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--status-info-border)] bg-white/72 text-[inherit] transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/90 dark:bg-white/5 dark:hover:bg-white/10"
              >
                <Volume2 size={18} />
              </button>
            </div>
            <p className="text-sm leading-6 text-[inherit]">{result.explanation?.summary}</p>
          </div>

          {/* Warnings */}
          {result.explanation?.warningsForPatient?.length > 0 && (
            <div className="section-entrance status-warning" style={{ animationDelay: "90ms" }}>
              <div className="mb-2 flex items-center gap-2">
                <div className="icon-badge-accent h-8 w-8 rounded-lg">
                  <AlertTriangle size={16} className="text-white" />
                </div>
                <span className="text-sm font-bold text-[inherit]">
                  {copy.warningsTitle}
                </span>
              </div>
              <ul className="space-y-1">
                {result.explanation.warningsForPatient.map((warning, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-[inherit]">
                    <span className="text-amber-500 mt-0.5">•</span>
                    <span>{warning}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Medicines */}
          <div className="section-entrance space-y-3" style={{ animationDelay: "130ms" }}>
            <h2 className="section-title flex items-center gap-2">
              <Pill size={18} className="text-[var(--brand)]" />
              {t("medicine_info")}
            </h2>

            {result.explanation?.medicines?.map((medicine, index) => (
              <div
                key={index}
                className="surface-card overflow-hidden"
              >
                <div className="flex items-center gap-2 p-4">
                  <button
                    onClick={() => toggleMedicine(index)}
                    className="flex min-w-0 flex-1 items-center justify-between gap-3 text-left"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <div
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${medicineTones[index % medicineTones.length]} shadow-[0_16px_30px_-18px_rgba(14,165,164,0.72)]`}
                      >
                        <Pill size={18} className="text-white" />
                      </div>
                      <div className="min-w-0">
                        <h3 className="truncate text-sm font-semibold text-[var(--text-primary)]">{medicine.name}</h3>
                        <p className="text-xs leading-5 text-[var(--text-secondary)]">{medicine.purpose}</p>
                      </div>
                    </div>
                    {expandedMedicine === index ? (
                      <ChevronUp size={18} className="shrink-0 text-[var(--text-tertiary)]" />
                    ) : (
                      <ChevronDown size={18} className="shrink-0 text-[var(--text-tertiary)]" />
                    )}
                  </button>
                  <div className="shrink-0">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        speakText(`${medicine.name}. ${medicine.purpose}. ${medicine.howToTake}`);
                      }}
                      className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-color)] bg-[var(--surface-highlight)] text-[var(--brand-strong)] transition-all duration-300 hover:-translate-y-0.5 hover:border-teal-300/40"
                    >
                      <Volume2 size={14} />
                    </button>
                  </div>
                </div>

                {expandedMedicine === index && (
                  <div className="space-y-3 border-t px-4 pb-4 pt-3" style={{ borderColor: "var(--border-color)", background: "var(--surface-muted)" }}>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div className="surface-outline rounded-xl p-3">
                        <div className="mb-1 flex items-center gap-1 text-xs text-[var(--text-tertiary)]">
                          <Clock size={10} />
                          {t("how_to_take")}
                        </div>
                        <p className="text-xs leading-5 text-[var(--text-primary)]">{medicine.howToTake}</p>
                      </div>
                      <div className="surface-outline rounded-xl p-3">
                        <div className="mb-1 flex items-center gap-1 text-xs text-[var(--text-tertiary)]">
                          <Pill size={10} />
                          {t("dosage")}
                        </div>
                        <p className="text-xs leading-5 text-[var(--text-primary)]">{medicine.dosage}</p>
                      </div>
                    </div>

                    {medicine.sideEffects?.length > 0 && (
                      <div className="status-warning rounded-xl p-3">
                        <span className="text-xs font-semibold text-[inherit]">{t("side_effects")}</span>
                        <div className="mt-1 flex flex-wrap gap-1.5">
                          {medicine.sideEffects.map((effect, i) => (
                            <span key={i} className="rounded-lg border border-[var(--status-warning-border)] bg-white/60 px-2 py-0.5 text-xs text-[inherit] dark:bg-white/5">
                              {effect}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {medicine.precautions?.length > 0 && (
                      <div className="status-warning rounded-xl p-3">
                        <span className="text-xs font-semibold text-[inherit]">{t("precautions")}</span>
                        <ul className="mt-1 space-y-1">
                          {medicine.precautions.map((precaution, i) => (
                            <li key={i} className="flex items-start gap-1 text-xs text-[inherit]">
                              <Shield size={10} className="mt-0.5 flex-shrink-0" />
                              {precaution}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Save Button */}
          <button
            onClick={saveToMemory}
            disabled={!result?.prescription || savedToMemory}
            className="section-entrance flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-teal-700 via-teal-500 to-sky-500 px-4 py-3 font-semibold text-white shadow-[0_20px_36px_-18px_rgba(14,165,164,0.48)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_24px_44px_-18px_rgba(14,165,164,0.54)] disabled:cursor-not-allowed disabled:opacity-70"
            style={{ animationDelay: "160ms" }}
          >
            <Save size={18} />
            {savedToMemory ? copy.saveSuccess : t("save_to_memory")}
          </button>

          {/* Disclaimer */}
          <div className="section-entrance surface-panel rounded-xl p-4" style={{ animationDelay: "190ms" }}>
            <div className="flex items-start gap-2">
              <Shield size={14} className="mt-0.5 flex-shrink-0 text-[var(--text-tertiary)]" />
              <p className="text-xs leading-5 text-[var(--text-secondary)]">
                {result.explanation?.disclaimer || t("disclaimer_text")}
              </p>
            </div>
          </div>
        </div>
      )}

      <div className="section-entrance space-y-3" style={{ animationDelay: "220ms" }}>
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 className="section-title flex items-center gap-2">
              <FileText size={18} className="text-[var(--brand)]" />
              {copy.historyTitle}
            </h2>
            <p className="section-copy">
              {copy.historyDescription}
            </p>
          </div>
          <span className="chip">{copy.savedCount(prescriptions.length)}</span>
        </div>

        {prescriptions.length > 0 ? (
          <div className="space-y-3">
            {prescriptions.map((rx, index) => {
              const isExpanded = expandedHistoryId === rx.id;

              return (
                <div key={rx.id} className="surface-card overflow-hidden">
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedHistoryId((currentId) =>
                        currentId === rx.id ? null : rx.id,
                      )
                    }
                    className="flex w-full items-start gap-3 p-4 text-left"
                  >
                    <div className="icon-badge h-11 w-11 shrink-0 rounded-2xl">
                      <FileText size={18} className="text-white" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-sm font-semibold text-[var(--text-primary)]">
                          {copy.historyCardTitle(prescriptions.length - index)}
                        </span>
                        <span className="chip">{formatDate(rx.date)}</span>
                        {rx.medicines?.length > 0 && (
                          <span className="chip">{copy.medicinesCount(rx.medicines.length)}</span>
                        )}
                      </div>
                      <p className="mt-2 text-sm leading-6 text-[var(--text-secondary)]">
                        {rx.summary || copy.historySummaryFallback}
                      </p>
                    </div>
                    {isExpanded ? (
                      <ChevronUp size={18} className="mt-1 shrink-0 text-[var(--text-tertiary)]" />
                    ) : (
                      <ChevronDown size={18} className="mt-1 shrink-0 text-[var(--text-tertiary)]" />
                    )}
                  </button>

                  {isExpanded && (
                    <div
                      className="space-y-4 border-t px-4 pb-4 pt-4"
                      style={{ borderColor: "var(--border-color)" }}
                    >
                      {rx.summary && (
                        <div className="status-info">
                          <p className="text-sm leading-6 text-[inherit]">{rx.summary}</p>
                        </div>
                      )}

                      {rx.generalInstructions?.length > 0 && (
                        <div className="surface-panel rounded-xl p-4">
                          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--text-tertiary)]">
                            {copy.generalInstructions}
                          </p>
                          <ul className="mt-2 space-y-2 text-sm text-[var(--text-secondary)]">
                            {rx.generalInstructions.map((instruction, instructionIndex) => (
                              <li key={instructionIndex} className="flex items-start gap-2">
                                <span className="mt-1 text-[var(--brand)]">•</span>
                                <span>{instruction}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {rx.medicines?.length > 0 && (
                        <div className="grid gap-3">
                          {rx.medicines.map((medicine, medicineIndex) => (
                            <div key={`${rx.id}-medicine-${medicineIndex}`} className="surface-panel rounded-xl p-4">
                              <div className="flex items-start gap-3">
                                <div
                                  className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${medicineTones[medicineIndex % medicineTones.length]} shadow-[0_16px_30px_-18px_rgba(14,165,164,0.72)]`}
                                >
                                  <Pill size={16} className="text-white" />
                                </div>
                                <div className="min-w-0 flex-1">
                                  <p className="text-sm font-semibold text-[var(--text-primary)]">
                                    {medicine.name}
                                  </p>
                                  {medicine.purpose && (
                                    <p className="mt-1 text-sm leading-6 text-[var(--text-secondary)]">
                                      {medicine.purpose}
                                    </p>
                                  )}
                                  <div className="mt-3 grid gap-2 sm:grid-cols-2">
                                    {medicine.dosage && (
                                      <div className="surface-outline rounded-xl p-3">
                                        <div className="text-xs text-[var(--text-tertiary)]">{t("dosage")}</div>
                                        <div className="mt-1 text-sm text-[var(--text-primary)]">{medicine.dosage}</div>
                                      </div>
                                    )}
                                    {medicine.howToTake && (
                                      <div className="surface-outline rounded-xl p-3">
                                        <div className="text-xs text-[var(--text-tertiary)]">{t("how_to_take")}</div>
                                        <div className="mt-1 text-sm text-[var(--text-primary)]">{medicine.howToTake}</div>
                                      </div>
                                    )}
                                  </div>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}

                      {rx.warningsForPatient?.length > 0 && (
                        <div className="status-warning rounded-xl p-4">
                          <div className="mb-2 flex items-center gap-2">
                            <AlertTriangle size={16} className="text-[inherit]" />
                            <span className="text-sm font-semibold text-[inherit]">
                              {copy.warningsTitle}
                            </span>
                          </div>
                          <ul className="space-y-2 text-sm text-[inherit]">
                            {rx.warningsForPatient.map((warning, warningIndex) => (
                              <li key={warningIndex} className="flex items-start gap-2">
                                <span className="mt-1">•</span>
                                <span>{warning}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {rx.ocrText && (
                        <div className="surface-panel rounded-xl p-4">
                          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--text-tertiary)]">
                            {copy.ocrText}
                          </p>
                          <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-[var(--text-secondary)]">
                            {rx.ocrText}
                          </p>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          <div className="empty-state">
            <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-3xl bg-[var(--surface-highlight)]">
              <FileText size={40} className="text-[var(--text-tertiary)]" />
            </div>
            <p className="font-semibold text-[var(--text-primary)]">{copy.noHistoryTitle}</p>
            <p className="mt-1 text-sm text-[var(--text-tertiary)]">
              {copy.noHistoryDescription}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
