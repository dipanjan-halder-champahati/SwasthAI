import { createContext, useContext, useState, useEffect } from "react";
import { useAuth } from "./AuthContext";

const languageMetadata = {
  en: {
    code: "en",
    name: "English",
    nativeName: "English",
    speechLocale: "en-IN",
    displayLocale: "en-IN",
  },
  hi: {
    code: "hi",
    name: "Hindi",
    nativeName: "हिन्दी",
    speechLocale: "hi-IN",
    displayLocale: "hi-IN",
  },
  bn: {
    code: "bn",
    name: "Bengali",
    nativeName: "বাংলা",
    speechLocale: "bn-IN",
    displayLocale: "bn-IN",
  },
};

const translations = {
  en: {
    app_name: "SwasthAI",
    tagline: "Your Health Companion",
    welcome: "Welcome",
    login: "Login",
    signup: "Sign Up",
    logout: "Logout",
    email: "Email",
    password: "Password",
    name: "Name",
    age: "Age",
    gender: "Gender",
    male: "Male",
    female: "Female",
    other: "Other",
    phone: "Phone Number",
    conditions: "Health Conditions",
    conditions_placeholder: "e.g., Diabetes, Hypertension",
    allergies: "Allergies",
    allergies_placeholder: "e.g., Penicillin, Peanuts",
    save: "Save",
    cancel: "Cancel",
    loading: "Loading...",

    // Navigation
    home: "Home",
    dashboard: "Dashboard",
    prescription: "Prescription",
    symptoms: "Symptoms",
    reminders: "Reminders",
    profile: "Profile",
    health_memory: "Health Memory",

    // Dashboard
    hello: "Hello",
    scan_prescription: "Scan Prescription",
    check_symptoms: "Check Symptoms",
    view_reminders: "My Reminders",
    view_history: "Health History",
    upcoming_reminders: "Upcoming Reminders",
    no_reminders: "No upcoming reminders",

    // Prescription
    upload_prescription: "Upload Prescription",
    take_photo: "Take Photo",
    choose_gallery: "Choose from Gallery",
    analyzing: "Analyzing prescription...",
    medicine_info: "Medicine Information",
    how_to_take: "How to Take",
    side_effects: "Side Effects",
    precautions: "Precautions",
    speak: "Speak",
    save_to_memory: "Save to Memory",

    // Symptoms
    symptom_checker: "Symptom Checker",
    describe_symptoms: "Describe how you are feeling...",
    quick_symptoms: "Quick Select",
    headache: "Headache",
    fever: "Fever",
    cough: "Cough",
    cold: "Cold",
    stomach_pain: "Stomach Pain",
    body_pain: "Body Pain",
    send: "Send",

    // Reminders
    add_reminder: "Add Reminder",
    medicine_name: "Medicine Name",
    dosage: "Dosage",
    time: "Time",
    frequency: "Frequency",
    daily: "Daily",
    twice_daily: "Twice Daily",
    thrice_daily: "Three Times Daily",
    custom_frequency: "Custom",
    add_time: "Add Time",
    remove_time: "Remove Time",
    reminder_times_required: "Please choose at least one reminder time",
    capture_photo: "Capture Photo",
    camera_loading: "Starting camera...",
    camera_access_error: "Camera access is unavailable. Please allow camera permission or upload a photo instead.",
    active: "Active",

    // Health Memory
    your_profile: "Your Profile",
    past_prescriptions: "Past Prescriptions",
    past_symptoms: "Past Symptoms",
    no_history: "No history yet",

    // Disclaimer
    disclaimer: "Disclaimer",
    disclaimer_text:
      "This tool provides general health information and is not a substitute for professional medical advice. Always consult a qualified healthcare provider.",
    emergency_warning:
      "If you are experiencing a medical emergency, please call emergency services immediately.",

    // Common
    error: "Something went wrong",
    try_again: "Try Again",
    success: "Success",
    confirm: "Confirm",
    delete: "Delete",
    edit: "Edit",
    back: "Back",
    next: "Next",
    skip: "Skip",
    or: "or",

    // Voice
    listening: "Listening...",
    tap_to_speak: "Tap to speak",
    voice_not_supported: "Voice input is not supported in your browser",
    speech_not_supported: "Voice playback is not supported in your browser",
    pause: "Pause",
    resume: "Resume",
    stop: "Stop",
  },
  hi: {
    app_name: "स्वास्थ्यAI",
    tagline: "आपका स्वास्थ्य साथी",
    welcome: "स्वागत है",
    login: "लॉग इन",
    signup: "साइन अप",
    logout: "लॉग आउट",
    email: "ईमेल",
    password: "पासवर्ड",
    name: "नाम",
    age: "आयु",
    gender: "लिंग",
    male: "पुरुष",
    female: "महिला",
    other: "अन्य",
    phone: "फ़ोन नंबर",
    conditions: "स्वास्थ्य स्थितियाँ",
    conditions_placeholder: "जैसे: मधुमेह, उच्च रक्तचाप",
    allergies: "एलर्जी",
    allergies_placeholder: "जैसे: पेनिसिलिन, मूंगफली",
    save: "सहेजें",
    cancel: "रद्द करें",
    loading: "लोड हो रहा है...",

    home: "होम",
    dashboard: "डैशबोर्ड",
    prescription: "दवाई पर्ची",
    symptoms: "लक्षण",
    reminders: "रिमाइंडर",
    profile: "प्रोफ़ाइल",
    health_memory: "स्वास्थ्य मेमोरी",

    hello: "नमस्ते",
    scan_prescription: "पर्ची स्कैन करें",
    check_symptoms: "लक्षण जांचें",
    view_reminders: "मेरे रिमाइंडर",
    view_history: "स्वास्थ्य इतिहास",
    upcoming_reminders: "आगामी रिमाइंडर",
    no_reminders: "कोई आगामी रिमाइंडर नहीं",

    upload_prescription: "पर्ची अपलोड करें",
    take_photo: "फोटो लें",
    choose_gallery: "गैलरी से चुनें",
    analyzing: "पर्ची का विश्लेषण हो रहा है...",
    medicine_info: "दवाई की जानकारी",
    how_to_take: "कैसे लें",
    side_effects: "दुष्प्रभाव",
    precautions: "सावधानियां",
    speak: "बोलें",
    save_to_memory: "मेमोरी में सहेजें",

    symptom_checker: "लक्षण जांचकर्ता",
    describe_symptoms: "बताएं आप कैसा महसूस कर रहे हैं...",
    quick_symptoms: "जल्दी चुनें",
    headache: "सिरदर्द",
    fever: "बुखार",
    cough: "खांसी",
    cold: "सर्दी",
    stomach_pain: "पेट दर्द",
    body_pain: "शरीर दर्द",
    send: "भेजें",

    add_reminder: "रिमाइंडर जोड़ें",
    medicine_name: "दवाई का नाम",
    dosage: "खुराक",
    time: "समय",
    frequency: "आवृत्ति",
    daily: "रोज़ाना",
    twice_daily: "दिन में दो बार",
    thrice_daily: "दिन में तीन बार",
    active: "सक्रिय",

    your_profile: "आपकी प्रोफ़ाइल",
    past_prescriptions: "पिछली पर्चियाँ",
    past_symptoms: "पिछले लक्षण",
    no_history: "कोई इतिहास नहीं",

    disclaimer: "अस्वीकरण",
    disclaimer_text:
      "यह टूल सामान्य स्वास्थ्य जानकारी प्रदान करता है और यह पेशेवर चिकित्सा सलाह का विकल्प नहीं है। हमेशा किसी योग्य स्वास्थ्य सेवा प्रदाता से परामर्श लें।",
    emergency_warning:
      "यदि आप किसी मेडिकल इमरजेंसी का सामना कर रहे हैं, तो कृपया तुरंत इमरजेंसी सेवाओं को कॉल करें।",

    error: "कुछ गलत हो गया",
    try_again: "पुनः प्रयास करें",
    success: "सफलता",
    confirm: "पुष्टि करें",
    delete: "हटाएं",
    edit: "संपादित करें",
    back: "वापस",
    next: "आगे",
    skip: "छोड़ें",
    or: "या",

    listening: "सुन रहा है...",
    tap_to_speak: "बोलने के लिए टैप करें",
    voice_not_supported: "आपके ब्राउज़र में वॉइस इनपुट सपोर्ट नहीं है",
  },
  bn: {
    app_name: "স্বাস্থ্যAI",
    tagline: "আপনার স্বাস্থ্য সঙ্গী",
    welcome: "স্বাগতম",
    login: "লগ ইন",
    signup: "সাইন আপ",
    logout: "লগ আউট",
    email: "ইমেইল",
    password: "পাসওয়ার্ড",
    name: "নাম",
    age: "বয়স",
    gender: "লিঙ্গ",
    male: "পুরুষ",
    female: "মহিলা",
    other: "অন্যান্য",
    phone: "ফোন নম্বর",
    conditions: "স্বাস্থ্য সমস্যা",
    conditions_placeholder: "যেমন: ডায়াবেটিস, উচ্চ রক্তচাপ",
    allergies: "এলার্জি",
    allergies_placeholder: "যেমন: পেনিসিলিন, চিনাবাদাম",
    save: "সংরক্ষণ",
    cancel: "বাতিল",
    loading: "লোড হচ্ছে...",

    home: "হোম",
    dashboard: "ড্যাশবোর্ড",
    prescription: "প্রেসক্রিপশন",
    symptoms: "লক্ষণ",
    reminders: "রিমাইন্ডার",
    profile: "প্রোফাইল",
    health_memory: "স্বাস্থ্য মেমরি",

    hello: "হ্যালো",
    scan_prescription: "প্রেসক্রিপশন স্ক্যান",
    check_symptoms: "লক্ষণ পরীক্ষা",
    view_reminders: "আমার রিমাইন্ডার",
    view_history: "স্বাস্থ্য ইতিহাস",
    upcoming_reminders: "আসন্ন রিমাইন্ডার",
    no_reminders: "কোনো আসন্ন রিমাইন্ডার নেই",

    upload_prescription: "প্রেসক্রিপশন আপলোড",
    take_photo: "ফটো তুলুন",
    choose_gallery: "গ্যালারি থেকে বাছুন",
    analyzing: "প্রেসক্রিপশন বিশ্লেষণ হচ্ছে...",
    medicine_info: "ওষুধের তথ্য",
    how_to_take: "কিভাবে খাবেন",
    side_effects: "পার্শ্বপ্রতিক্রিয়া",
    precautions: "সতর্কতা",
    speak: "শুনুন",
    save_to_memory: "মেমরিতে সংরক্ষণ",

    symptom_checker: "লক্ষণ পরীক্ষক",
    describe_symptoms: "আপনি কেমন অনুভব করছেন বলুন...",
    quick_symptoms: "দ্রুত নির্বাচন",
    headache: "মাথা ব্যথা",
    fever: "জ্বর",
    cough: "কাশি",
    cold: "ঠান্ডা",
    stomach_pain: "পেট ব্যথা",
    body_pain: "শরীর ব্যথা",
    send: "পাঠান",

    add_reminder: "রিমাইন্ডার যোগ করুন",
    medicine_name: "ওষুধের নাম",
    dosage: "ডোজ",
    time: "সময়",
    frequency: "কতবার",
    daily: "প্রতিদিন",
    twice_daily: "দিনে দুইবার",
    thrice_daily: "দিনে তিনবার",
    active: "সক্রিয়",

    your_profile: "আপনার প্রোফাইল",
    past_prescriptions: "আগের প্রেসক্রিপশন",
    past_symptoms: "আগের লক্ষণ",
    no_history: "কোনো ইতিহাস নেই",

    disclaimer: "দাবিত্যাগ",
    disclaimer_text:
      "এই টুলটি সাধারণ স্বাস্থ্য তথ্য প্রদান করে এবং এটি পেশাদার চিকিৎসা পরামর্শের বিকল্প নয়। সর্বদা একজন যোগ্য স্বাস্থ্যসেবা প্রদানকারীর সাথে পরামর্শ করুন।",
    emergency_warning:
      "আপনি যদি মেডিকেল ইমার্জেন্সির সম্মুখীন হন, অনুগ্রহ করে অবিলম্বে ইমার্জেন্সি সার্ভিসে কল করুন।",

    error: "কিছু ভুল হয়েছে",
    try_again: "আবার চেষ্টা করুন",
    success: "সফল",
    confirm: "নিশ্চিত",
    delete: "মুছুন",
    edit: "সম্পাদনা",
    back: "পিছনে",
    next: "পরবর্তী",
    skip: "এড়িয়ে যান",
    or: "অথবা",

    listening: "শুনছি...",
    tap_to_speak: "বলতে ট্যাপ করুন",
    voice_not_supported: "আপনার ব্রাউজারে ভয়েস ইনপুট সমর্থিত নয়",
  },
};

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const { user } = useAuth();
  const [currentLanguage, setCurrentLanguage] = useState(() => {
    return localStorage.getItem("swasthai_language") || "en";
  });

  useEffect(() => {
    localStorage.setItem("swasthai_language", currentLanguage);
    document.documentElement.lang = currentLanguage;
  }, [currentLanguage]);

  useEffect(() => {
    const preferredLanguage = user?.preferences?.language;

    if (
      preferredLanguage &&
      preferredLanguage !== currentLanguage &&
      translations[preferredLanguage] &&
      languageMetadata[preferredLanguage]
    ) {
      setCurrentLanguage(preferredLanguage);
    }
  }, [user?.preferences?.language]);

  const t = (key) => {
    return (
      translations[currentLanguage]?.[key] || translations["en"][key] || key
    );
  };

  const setLanguage = (lang) => {
    if (translations[lang] && languageMetadata[lang]) {
      setCurrentLanguage(lang);
    }
  };

  const availableLanguages = Object.values(languageMetadata).map(
    ({ speechLocale, ...language }) => language,
  );

  return (
    <LanguageContext.Provider
      value={{
        currentLanguage,
        speechLocale:
          languageMetadata[currentLanguage]?.speechLocale ||
          languageMetadata.en.speechLocale,
        displayLocale:
          languageMetadata[currentLanguage]?.displayLocale ||
          languageMetadata.en.displayLocale,
        setLanguage,
        t,
        availableLanguages,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return context;
}
