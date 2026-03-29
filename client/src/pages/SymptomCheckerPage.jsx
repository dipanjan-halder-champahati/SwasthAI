import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mic,
  Send,
  Volume2,
  Pause,
  Play,
  Square,
  Loader2,
  AlertTriangle,
  MicOff,
  Calendar,
  ChevronDown,
  ChevronUp,
  History,
} from "lucide-react";
import toast from "react-hot-toast";
import { useLanguage } from "../context/LanguageContext";
import { useHealth } from "../context/HealthContext";
import { useTextToSpeech } from "../hooks";
import { symptomAPI } from "../services/api";
import {
  buildSymptomHistoryMessages,
  formatSymptomAnalysisText,
  getSymptomSectionLabels,
} from "../utils/symptomHistory";
import { getAiFallbackToast } from "../utils/aiFallback";

const symptomCopy = {
  en: {
    greeting:
      "Hello! I can help with general health information. How are you feeling today?",
    emergencyBadge: "Emergency",
    sections: {
      possibleCauses: "Possible causes",
      immediateAdvice: "What to do now",
      homeRemedies: "Home remedies",
      whenToSeeDoctor: "See a doctor if",
      warnings: "Keep in mind",
    },
    fallbackAnalysis: {
      urgencyLevel: "medium",
      urgencyExplanation:
        "Your symptoms do not clearly suggest an emergency, but they should still be monitored carefully.",
      possibleCauses: [
        {
          condition: "Common cold",
          explanation: "A viral infection can cause runny nose, cough, and mild fever.",
        },
        {
          condition: "Seasonal allergies",
          explanation:
            "Dust, pollen, or weather changes can sometimes create similar symptoms.",
        },
      ],
      immediateAdvice: [
        "Rest and stay hydrated.",
        "Monitor your temperature and energy level.",
        "Use simple over-the-counter relief only if it is already safe for you.",
      ],
      homeRemedies: [
        {
          remedy: "Warm fluids",
          instructions: "Sip warm water or light soup through the day.",
        },
        {
          remedy: "Steam inhalation",
          instructions: "Use gentle steam for congestion if it feels comfortable.",
        },
      ],
      whenToSeeDoctor: [
        "Fever lasts more than 3 days.",
        "You have trouble breathing.",
        "Symptoms become worse instead of improving.",
      ],
      warningsForPatient: [],
    },
  },
  hi: {
    greeting:
      "नमस्ते! मैं सामान्य स्वास्थ्य जानकारी में आपकी मदद कर सकता हूं। आप आज कैसा महसूस कर रहे हैं?",
    emergencyBadge: "आपात स्थिति",
    sections: {
      possibleCauses: "संभावित कारण",
      immediateAdvice: "अभी क्या करें",
      homeRemedies: "घरेलू उपाय",
      whenToSeeDoctor: "डॉक्टर से कब मिलें",
      warnings: "ध्यान रखें",
    },
    fallbackAnalysis: {
      urgencyLevel: "medium",
      urgencyExplanation:
        "आपके लक्षण अभी स्पष्ट रूप से आपात स्थिति नहीं दिखाते, लेकिन इन्हें ध्यान से मॉनिटर करना चाहिए।",
      possibleCauses: [
        {
          condition: "सामान्य सर्दी",
          explanation:
            "वायरल संक्रमण के कारण नाक बहना, खांसी और हल्का बुखार हो सकता है।",
        },
        {
          condition: "मौसमी एलर्जी",
          explanation:
            "धूल, परागकण या मौसम बदलने से ऐसे ही लक्षण हो सकते हैं।",
        },
      ],
      immediateAdvice: [
        "आराम करें और पर्याप्त पानी पिएं।",
        "तापमान और ऊर्जा स्तर पर नज़र रखें।",
        "यदि आपके लिए सुरक्षित हो तो ही सामान्य दवाओं का उपयोग करें।",
      ],
      homeRemedies: [
        {
          remedy: "गर्म तरल",
          instructions: "दिन भर गुनगुना पानी या हल्का सूप लें।",
        },
        {
          remedy: "भाप लेना",
          instructions: "जकड़न होने पर आरामदायक लगे तो हल्की भाप लें।",
        },
      ],
      whenToSeeDoctor: [
        "बुखार 3 दिन से अधिक रहे।",
        "सांस लेने में तकलीफ हो।",
        "लक्षण बेहतर होने के बजाय बढ़ने लगें।",
      ],
      warningsForPatient: [],
    },
  },
  bn: {
    greeting:
      "হ্যালো! আমি সাধারণ স্বাস্থ্য তথ্য নিয়ে সাহায্য করতে পারি। আপনি আজ কেমন অনুভব করছেন?",
    emergencyBadge: "জরুরি অবস্থা",
    sections: {
      possibleCauses: "সম্ভাব্য কারণ",
      immediateAdvice: "এখন কী করবেন",
      homeRemedies: "ঘরোয়া উপায়",
      whenToSeeDoctor: "কখন ডাক্তার দেখাবেন",
      warnings: "মনে রাখুন",
    },
    fallbackAnalysis: {
      urgencyLevel: "medium",
      urgencyExplanation:
        "আপনার লক্ষণগুলি এখনই স্পষ্ট জরুরি অবস্থা বোঝায় না, তবে এগুলো খেয়াল রাখা দরকার।",
      possibleCauses: [
        {
          condition: "সাধারণ সর্দি",
          explanation:
            "ভাইরাল সংক্রমণের কারণে নাক দিয়ে পানি পড়া, কাশি এবং হালকা জ্বর হতে পারে।",
        },
        {
          condition: "মৌসুমি অ্যালার্জি",
          explanation:
            "ধুলো, পরাগ বা আবহাওয়া বদলের কারণে এমন লক্ষণ দেখা দিতে পারে।",
        },
      ],
      immediateAdvice: [
        "বিশ্রাম নিন এবং পর্যাপ্ত পানি পান করুন।",
        "তাপমাত্রা ও শক্তির মাত্রা লক্ষ্য করুন।",
        "যদি আপনার জন্য নিরাপদ হয়, তবেই সাধারণ ওষুধ ব্যবহার করুন।",
      ],
      homeRemedies: [
        {
          remedy: "গরম তরল",
          instructions: "সারা দিনে গরম পানি বা হালকা স্যুপ পান করুন।",
        },
        {
          remedy: "স্টিম ইনহেলেশন",
          instructions: "অস্বস্তি না হলে নাক বন্ধ থাকলে হালকা স্টিম নিতে পারেন।",
        },
      ],
      whenToSeeDoctor: [
        "জ্বর ৩ দিনের বেশি থাকে।",
        "শ্বাস নিতে কষ্ট হয়।",
        "লক্ষণ কমার বদলে আরও বাড়তে থাকে।",
      ],
      warningsForPatient: [],
    },
  },
};

function getSymptomCopy(language) {
  return symptomCopy[language] || symptomCopy.en;
}

const symptomUiCopy = {
  en: {
    quickStartTitle: "Start here",
    quickStartNote: "Tap a symptom or type your own. Voice is ready.",
    currentChat: "Current chat",
    historyTab: "History",
    savedChat: "Saved symptom chat",
    noHistoryTitle: "No saved symptom chats yet",
    noHistoryDescription:
      "Start a symptom check and your conversation history will appear here.",
    analyzeFailed: "Failed to analyze symptoms",
  },
  hi: {
    quickStartTitle: "यहीं से शुरू करें",
    quickStartNote: "किसी लक्षण पर टैप करें या अपना खुद लिखें।",
    currentChat: "वर्तमान चैट",
    historyTab: "इतिहास",
    savedChat: "सेव की गई लक्षण चैट",
    noHistoryTitle: "अभी तक कोई सेव की गई लक्षण चैट नहीं है",
    noHistoryDescription:
      "एक लक्षण जांच शुरू करें और आपकी बातचीत का इतिहास यहाँ दिखाई देगा।",
    analyzeFailed: "लक्षणों का विश्लेषण नहीं हो सका",
  },
  bn: {
    quickStartTitle: "এখান থেকে শুরু করুন",
    quickStartNote: "একটি লক্ষণে ট্যাপ করুন বা নিজের মতো লিখুন।",
    currentChat: "বর্তমান চ্যাট",
    historyTab: "ইতিহাস",
    savedChat: "সেভ করা লক্ষণ চ্যাট",
    noHistoryTitle: "এখনও কোনও সেভ করা লক্ষণ চ্যাট নেই",
    noHistoryDescription:
      "একটি লক্ষণ পরীক্ষা শুরু করুন, আপনার কথোপকথনের ইতিহাস এখানে দেখা যাবে।",
    analyzeFailed: "লক্ষণ বিশ্লেষণ করা যায়নি",
  },
};

function sanitizeTextForSpeech(text) {
  return text
    .replace(/\*\*/g, "")
    .replace(/^- /gm, "")
    .replace(/\n{2,}/g, ". ")
    .replace(/\n/g, ", ")
    .trim();
}

export default function SymptomCheckerPage() {
  const { t, currentLanguage, speechLocale, displayLocale } = useLanguage();
  const { addSymptomSession, symptoms } = useHealth();
  const {
    isSpeaking,
    isPaused,
    isSupported: speechPlaybackSupported,
    speak,
    pause,
    resume,
    stop,
  } = useTextToSpeech();
  const copy = getSymptomCopy(currentLanguage);
  const uiCopy = symptomUiCopy[currentLanguage] || symptomUiCopy.en;
  const greetingMessage = copy.greeting;
  const sectionLabels = getSymptomSectionLabels(currentLanguage);

  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content: greetingMessage,
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [voiceSupported, setVoiceSupported] = useState(false);
  const [activeView, setActiveView] = useState("chat");
  const [expandedHistoryId, setExpandedHistoryId] = useState(null);
  const [activeSpeechId, setActiveSpeechId] = useState(null);

  const messagesContainerRef = useRef(null);
  const recognitionRef = useRef(null);
  const speechSessionRef = useRef(0);

  useEffect(() => {
    const supported =
      "webkitSpeechRecognition" in window || "SpeechRecognition" in window;
    setVoiceSupported(supported);

    if (supported) {
      const SpeechRecognition =
        window.SpeechRecognition || window.webkitSpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = true;
      recognitionRef.current.lang = speechLocale;

      recognitionRef.current.onresult = (event) => {
        const transcript = Array.from(event.results)
          .map((result) => result[0].transcript)
          .join("");
        setInput(transcript);
      };

      recognitionRef.current.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current.onerror = () => {
        setIsListening(false);
      };
    }
  }, [speechLocale]);

  useEffect(() => {
    setMessages((previousMessages) => {
      if (
        previousMessages.length === 1 &&
        previousMessages[0].role === "assistant" &&
        !previousMessages[0].analysis
      ) {
        return [{ role: "assistant", content: greetingMessage }];
      }

      return previousMessages;
    });
  }, [greetingMessage]);

  useEffect(() => {
    if (typeof window === "undefined" || window.innerWidth >= 1024) {
      return;
    }

    messagesContainerRef.current?.scrollTo({
      top: messagesContainerRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [loading, messages]);

  useEffect(() => {
    return () => {
      recognitionRef.current?.stop?.();
      stop();
    };
  }, [stop]);

  useEffect(() => {
    if (activeView !== "chat" && activeSpeechId) {
      speechSessionRef.current += 1;
      setActiveSpeechId(null);
      stop();
    }
  }, [activeSpeechId, activeView, stop]);

  const stopSpeechPlayback = () => {
    speechSessionRef.current += 1;
    setActiveSpeechId(null);
    stop();
  };

  const handleSpeakMessage = (messageId, text) => {
    if (!speechPlaybackSupported) {
      toast.error(t("speech_not_supported"));
      return;
    }

    const nextSessionId = speechSessionRef.current + 1;
    speechSessionRef.current = nextSessionId;
    setActiveSpeechId(messageId);

    const speechStarted = speak(sanitizeTextForSpeech(text), {
      lang: speechLocale,
      rate: 0.94,
      pitch: 1,
      onEnd: () => {
        if (speechSessionRef.current === nextSessionId) {
          setActiveSpeechId(null);
        }
      },
      onError: () => {
        if (speechSessionRef.current === nextSessionId) {
          setActiveSpeechId(null);
        }
      },
    });

    if (!speechStarted) {
      if (speechSessionRef.current === nextSessionId) {
        setActiveSpeechId(null);
      }
      toast.error(t("speech_not_supported"));
    }
  };

  const toggleSpeechPause = () => {
    if (isPaused) {
      resume();
      return;
    }

    pause();
  };

  const toggleListening = () => {
    if (!voiceSupported) {
      toast.error(t("voice_not_supported"));
      return;
    }

    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
    } else {
      recognitionRef.current?.start();
      setIsListening(true);
      toast.success(t("listening"));
    }
  };

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMessage = input.trim();
    stopSpeechPlayback();
    setInput("");
    setMessages((prev) => [...prev, { role: "user", content: userMessage }]);
    setLoading(true);

    try {
      const response = await symptomAPI.check({
        symptoms: userMessage,
        language: currentLanguage,
      });

      const analysis = response.data.data.analysis;
      const isEmergency = response.data.data.isEmergency;
      const record = response.data.data.record;
      const meta = response.data.data.meta;
      const assistantMessage = formatSymptomAnalysisText(
        analysis,
        sectionLabels,
        t("disclaimer_text"),
        t("disclaimer"),
      );

      if (meta?.aiMode === "mock") {
        toast(getAiFallbackToast(meta.fallbackReason), {
          icon: "!",
        });
      }

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: assistantMessage,
          isEmergency: isEmergency || analysis.urgencyLevel === "emergency",
          analysis,
        },
      ]);

      addSymptomSession({
        ...(record || {}),
        symptoms: userMessage,
        analysis,
        isEmergency,
        assistantMessage,
        messages: [
          { role: "user", content: userMessage },
          {
            role: "assistant",
            content: assistantMessage,
            isEmergency: isEmergency || analysis.urgencyLevel === "emergency",
            analysis,
          },
        ],
      });
    } catch (error) {
      console.error("Symptom check error:", error);
      setMessages((prev) => prev.slice(0, -1));
      setInput(userMessage);
      toast.error(
        error.response?.data?.message || uiCopy.analyzeFailed,
      );
    }

    setLoading(false);
  };

  const quickSymptoms = [
    { key: "headache", label: t("headache") },
    { key: "fever", label: t("fever") },
    { key: "cough", label: t("cough") },
    { key: "cold", label: t("cold") },
    { key: "stomach_pain", label: t("stomach_pain") },
    { key: "body_pain", label: t("body_pain") },
  ];

  const handleQuickSymptom = (symptom) => {
    setInput((prev) => (prev ? `${prev}, ${symptom}` : symptom));
  };

  return (
    <div
      className="mx-auto flex min-h-0 w-full max-w-6xl flex-col gap-2 lg:h-[calc(100dvh-9.75rem)]"
      style={{ minHeight: "calc(100dvh - 9.75rem)" }}
    >
      <div className="surface-card shrink-0 p-3 sm:p-3.5">
        {activeView === "chat" && (
          <div className="flex flex-col gap-2.5 lg:grid lg:grid-cols-[minmax(0,1fr)_13rem] lg:items-start">
            <div className="min-w-0">
              <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--text-tertiary)]">
                {t("quick_symptoms")}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {quickSymptoms.map((symptom) => (
                  <button
                    key={symptom.key}
                    onClick={() => handleQuickSymptom(symptom.label)}
                    className="rounded-full border px-2.5 py-1 text-[11px] font-semibold text-[var(--text-primary)] transition-all duration-300 hover:-translate-y-0.5 hover:border-teal-300/50 hover:bg-[var(--surface-highlight)] sm:px-3 sm:text-xs"
                    style={{
                      background: "var(--surface-solid)",
                      borderColor: "var(--border-color)",
                    }}
                  >
                    {symptom.label}
                  </button>
                ))}
              </div>
            </div>
            <div
              className="rounded-xl border px-3 py-2 text-[11px] leading-4 text-[var(--text-secondary)] lg:max-w-[13rem]"
              style={{
                background: "var(--surface-muted)",
                borderColor: "var(--border-color)",
              }}
            >
              <p className="font-semibold uppercase tracking-[0.12em] text-[var(--text-primary)]">
                {uiCopy.quickStartTitle}
              </p>
              <p className="mt-1 leading-4">
                {uiCopy.quickStartNote}
              </p>
            </div>
          </div>
        )}

        <div className={`segmented-control p-1 ${activeView === "chat" ? "mt-2" : ""}`}>
          <button
            type="button"
            onClick={() => setActiveView("chat")}
            className={`segmented-tab px-3 py-2 text-[13px] ${activeView === "chat" ? "segmented-tab-active" : ""}`}
          >
            <Send size={16} />
            <span>{uiCopy.currentChat}</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveView("history")}
            className={`segmented-tab px-3 py-2 text-[13px] ${activeView === "history" ? "segmented-tab-active" : ""}`}
          >
            <History size={16} />
            <span>{uiCopy.historyTab}</span>
            <span className="rounded-full bg-[var(--surface-highlight)] px-2 py-0.5 text-xs font-semibold text-[var(--text-secondary)]">
              {symptoms.length}
            </span>
          </button>
        </div>
      </div>

      {activeView === "history" ? (
        <div className="surface-card flex-1 overflow-y-auto p-4 sm:p-5">
          {symptoms.length > 0 ? (
            <div className="space-y-3">
              {symptoms.map((session) => {
                const historyMessages = buildSymptomHistoryMessages(
                  session,
                  sectionLabels,
                  t("disclaimer_text"),
                  t("disclaimer"),
                );
                const isExpanded = expandedHistoryId === session.id;
                const urgencyLevel = session.analysis?.urgencyLevel;

                return (
                  <div key={session.id} className="surface-card overflow-hidden">
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedHistoryId((currentId) =>
                          currentId === session.id ? null : session.id,
                        )
                      }
                      className="flex w-full items-start gap-3 p-4 text-left"
                    >
                      <div
                        className={`mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${
                          session.isEmergency
                            ? "bg-gradient-to-br from-red-500 to-red-600 shadow-red-500/25"
                            : "bg-gradient-to-br from-teal-600 to-sky-500 shadow-teal-500/20"
                        }`}
                      >
                        <History size={18} className="text-white" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-sm font-semibold text-[var(--text-primary)]">
                            {uiCopy.savedChat}
                          </span>
                          <span className="chip">
                            <Calendar size={12} />
                            {new Intl.DateTimeFormat(displayLocale, {
                              day: "numeric",
                              month: "short",
                              year: "numeric",
                            }).format(new Date(session.date))}
                          </span>
                          {urgencyLevel && (
                            <span
                              className={`rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.08em] ${
                                urgencyLevel === "high" || urgencyLevel === "emergency"
                                  ? "status-danger"
                                  : urgencyLevel === "medium"
                                    ? "status-warning"
                                    : "status-success"
                              }`}
                            >
                              {urgencyLevel}
                            </span>
                          )}
                        </div>
                        <p className="mt-2 text-sm leading-6 text-[var(--text-secondary)]">
                          {session.symptoms}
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
                        className="space-y-3 border-t px-4 pb-4 pt-3"
                        style={{ borderColor: "var(--border-color)" }}
                      >
                        {historyMessages.map((message, index) => (
                          <div
                            key={`${session.id}-${message.role}-${index}`}
                            className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
                          >
                            <div
                              className={`max-w-[88%] rounded-2xl px-4 py-3 ${
                                message.role === "user"
                                  ? "chat-bubble-user"
                                  : message.isEmergency
                                    ? "rounded-bl-md border border-red-200 bg-red-50 text-red-950 dark:border-red-500/22 dark:bg-red-500/10 dark:text-red-50"
                                    : "chat-bubble-ai"
                              }`}
                            >
                              {message.isEmergency && (
                                <div className="mb-2 flex items-center gap-2 border-b border-red-200 pb-2 dark:border-red-500/18">
                                  <AlertTriangle size={16} className="text-red-600" />
                                  <span className="text-sm font-bold text-red-600 dark:text-red-300">
                                    {copy.emergencyBadge}
                                  </span>
                                </div>
                              )}
                              <div className="whitespace-pre-wrap text-sm">
                                {message.content.split("\n").map((line, lineIndex) => (
                                  <p
                                    key={lineIndex}
                                    className={
                                      line.startsWith("**")
                                        ? "mb-1 mt-2 font-semibold text-[inherit]"
                                        : "text-[inherit]"
                                    }
                                  >
                                    {line.replace(/\*\*/g, "")}
                                  </p>
                                ))}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="surface-panel mt-2 px-5 py-6 text-center">
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[var(--surface-highlight)]">
                <History size={20} className="text-[var(--text-tertiary)]" />
              </div>
              <p className="text-sm font-semibold text-[var(--text-primary)]">
                {uiCopy.noHistoryTitle}
              </p>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">
                {uiCopy.noHistoryDescription}
              </p>
            </div>
          )}
        </div>
      ) : (
        <div className="surface-card min-h-0 flex flex-1 flex-col">
          <div
            ref={messagesContainerRef}
            className="min-h-0 flex-1 space-y-3 overflow-y-auto px-4 pb-20 pt-3 sm:px-5 sm:pb-24 sm:pt-4 lg:space-y-4 lg:px-6 lg:pb-28 lg:pt-4"
          >
            <AnimatePresence mode="popLayout">
              {messages.map((message, index) => {
                const messageId = `${message.role}-${index}`;
                const isActiveSpeech =
                  message.role === "assistant" &&
                  activeSpeechId === messageId &&
                  isSpeaking;

                return (
                  <motion.div
                    key={messageId}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`rounded-2xl px-4 py-3 ${
                        message.role === "user"
                          ? "max-w-[82%] chat-bubble-user lg:max-w-[70%]"
                          : message.isEmergency
                            ? "max-w-[96%] rounded-bl-md border border-red-200 bg-red-50 text-red-950 dark:border-red-500/22 dark:bg-red-500/10 dark:text-red-50 lg:max-w-[90%] xl:max-w-[84%]"
                            : "max-w-[96%] chat-bubble-ai lg:max-w-[90%] xl:max-w-[84%]"
                      } ${
                        isActiveSpeech
                          ? "ring-1 ring-teal-400/40 shadow-[0_18px_36px_-24px_rgba(20,184,166,0.42)]"
                          : ""
                      }`}
                    >
                      {message.isEmergency && (
                        <div className="mb-2 flex items-center gap-2 border-b border-red-200 pb-2 dark:border-red-500/18">
                          <AlertTriangle size={16} className="text-red-600" />
                          <span className="text-sm font-bold text-red-600 dark:text-red-300">
                            {copy.emergencyBadge}
                          </span>
                        </div>
                      )}
                      <div className="whitespace-pre-wrap text-sm leading-7">
                        {message.content.split("\n").map((line, i) => (
                          <p
                            key={i}
                            className={
                              line.startsWith("**")
                                ? "mb-1 mt-2 font-semibold text-[inherit]"
                                : "text-[inherit]"
                            }
                          >
                            {line.replace(/\*\*/g, "")}
                          </p>
                        ))}
                      </div>
                      {message.role === "assistant" && (
                        <div className="mt-3 flex flex-wrap items-center gap-2">
                          <button
                            onClick={() =>
                              handleSpeakMessage(messageId, message.content)
                            }
                            disabled={!speechPlaybackSupported}
                            className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-medium text-teal-700 transition-all duration-300 hover:bg-[var(--surface-highlight-strong)] disabled:cursor-not-allowed disabled:opacity-50 dark:text-teal-300"
                            style={{ background: "var(--surface-highlight)" }}
                          >
                            <Volume2 size={14} />
                            {t("speak")}
                          </button>
                          {activeSpeechId === messageId && isSpeaking && (
                            <>
                              <button
                                onClick={toggleSpeechPause}
                                className="inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-medium text-[var(--text-primary)] transition-all duration-300 hover:border-teal-300/40 hover:bg-[var(--surface-highlight)]"
                                style={{
                                  background: "var(--surface-elevated)",
                                  borderColor: "var(--border-color)",
                                }}
                              >
                                {isPaused ? <Play size={14} /> : <Pause size={14} />}
                                {isPaused ? t("resume") : t("pause")}
                              </button>
                              <button
                                onClick={stopSpeechPlayback}
                                className="inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition-all duration-300 hover:border-red-300/40 hover:text-[var(--text-primary)]"
                                style={{
                                  background: "var(--surface-elevated)",
                                  borderColor: "var(--border-color)",
                                }}
                              >
                                <Square size={12} />
                                {t("stop")}
                              </button>
                            </>
                          )}
                        </div>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>

            {loading && (
              <div className="flex justify-start">
                <div
                  className="rounded-2xl rounded-bl-md border px-4 py-3"
                  style={{
                    background: "var(--surface-solid)",
                    borderColor: "var(--border-color)",
                  }}
                >
                  <div className="flex gap-1.5">
                    <span
                      className="h-2 w-2 animate-bounce rounded-full bg-teal-400"
                      style={{ animationDelay: "0ms" }}
                    />
                    <span
                      className="h-2 w-2 animate-bounce rounded-full bg-teal-400"
                      style={{ animationDelay: "150ms" }}
                    />
                    <span
                      className="h-2 w-2 animate-bounce rounded-full bg-teal-400"
                      style={{ animationDelay: "300ms" }}
                    />
                  </div>
                </div>
              </div>
            )}
          </div>

          <div
            className="sticky bottom-0 z-10 mt-auto border-t px-3 pb-2.5 pt-2.5 sm:px-4 sm:pb-3 sm:pt-3"
            style={{
              background: "var(--surface-solid)",
              borderColor: "var(--glass-border)",
              boxShadow: "0 -18px 32px -28px rgba(15, 118, 110, 0.35)",
            }}
          >
            <div className="flex gap-2 sm:gap-3">
              <button
                onClick={toggleListening}
                disabled={!voiceSupported}
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                  isListening
                    ? "bg-red-500 text-white"
                    : voiceSupported
                      ? "border text-[var(--text-secondary)] hover:border-teal-300/50 hover:text-[var(--text-primary)]"
                      : "bg-gray-100 text-gray-400"
                }`}
                style={
                  !isListening && voiceSupported
                    ? {
                        background: "var(--surface-elevated)",
                        borderColor: "var(--border-color)",
                      }
                    : undefined
                }
              >
                {isListening ? <MicOff size={20} /> : <Mic size={20} />}
              </button>
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && !loading && sendMessage()}
                placeholder={t("describe_symptoms")}
                className="h-10 flex-1 rounded-xl px-4 text-sm sm:text-base"
                disabled={loading}
              />
              <button
                onClick={sendMessage}
                disabled={loading || !input.trim()}
                className={`flex h-10 shrink-0 items-center justify-center gap-2 rounded-xl px-3.5 text-sm font-semibold sm:px-4 ${
                  loading || !input.trim()
                    ? "bg-gray-100 text-gray-400"
                    : "bg-gradient-to-r from-teal-700 to-sky-500 text-white"
                }`}
              >
                {loading ? <Loader2 size={18} className="animate-spin" /> : <Send size={18} />}
                <span>{t("send")}</span>
              </button>
            </div>
            {isListening && (
              <div className="mt-2 flex items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-2 dark:border-red-500/22 dark:bg-red-500/10">
                <div className="h-2 w-2 animate-pulse rounded-full bg-red-500" />
                <span className="text-sm font-medium text-red-600 dark:text-red-300">
                  {t("listening")}
                </span>
              </div>
            )}
            <p className="mt-2 text-center text-[11px] text-[var(--text-tertiary)]">
              {t("disclaimer_text")}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
