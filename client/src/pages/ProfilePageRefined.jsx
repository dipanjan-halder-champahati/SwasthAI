import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Globe,
  Heart,
  LogOut,
  Plus,
  Save,
  Settings,
  Shield,
  User,
  X,
} from "lucide-react";
import toast from "react-hot-toast";
import { useLanguage } from "../context/LanguageContext";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";
import {
  PROFILE_ALLERGY_SUGGESTIONS,
  PROFILE_CONDITION_SUGGESTIONS,
} from "../constants/profileSuggestions";
import {
  formatListInput,
  hasListValue,
  normalizeListValue,
  parseListInput,
} from "../utils/profileListUtils";

const languageBadges = {
  en: "EN",
  hi: "\u0939\u093f",
  bn: "\u09ac\u09be",
};

const languageHeading =
  "Language / \u092d\u093e\u0937\u093e / \u09ad\u09be\u09b7\u09be";

const profileCopy = {
  en: {
    subtitle: "Manage your account and care details",
    languageLabel: "Language",
    careTags: "Care tags",
    preferences: "Preferences",
    detailsKicker: "Details",
    detailsTitle: "Basic information",
    detailsDescription:
      "Name, phone, age, gender, language, conditions, and allergies are saved to your SwasthAI profile in MongoDB after you tap Save.",
    emailNote:
      "Email is managed by Clerk and synced into your SwasthAI profile.",
    selectGender: "Select",
    healthKicker: "Health",
    safetyKicker: "Safety",
    suggestions: "Suggestions",
    noConditions: "No conditions added",
    noAllergies: "No allergies added",
    conditionsHint:
      "Tap to add a common condition or use the list as a quick reference.",
    allergiesHint:
      "Tap to add a common allergy or keep these as a safety checklist.",
    profileUpdated: "Profile updated!",
  },
  hi: {
    subtitle: "अपना अकाउंट और केयर विवरण प्रबंधित करें",
    languageLabel: "भाषा",
    careTags: "केयर टैग",
    preferences: "पसंद",
    detailsKicker: "विवरण",
    detailsTitle: "बुनियादी जानकारी",
    detailsDescription:
      "नाम, फोन, आयु, लिंग, भाषा, स्वास्थ्य स्थितियाँ और एलर्जी, Save दबाने के बाद आपकी SwasthAI प्रोफ़ाइल में MongoDB पर सेव हो जाती हैं।",
    emailNote:
      "ईमेल Clerk द्वारा प्रबंधित होता है और आपकी SwasthAI प्रोफ़ाइल में सिंक किया जाता है।",
    selectGender: "चुनें",
    healthKicker: "स्वास्थ्य",
    safetyKicker: "सुरक्षा",
    suggestions: "सुझाव",
    noConditions: "कोई स्वास्थ्य स्थिति नहीं जोड़ी गई",
    noAllergies: "कोई एलर्जी नहीं जोड़ी गई",
    conditionsHint:
      "कोई सामान्य स्थिति जल्दी से जोड़ने के लिए टैप करें या इसे संदर्भ सूची की तरह इस्तेमाल करें।",
    allergiesHint:
      "सामान्य एलर्जी जल्दी से जोड़ें या इसे सुरक्षा चेकलिस्ट की तरह रखें।",
    profileUpdated: "प्रोफ़ाइल अपडेट हो गई!",
  },
  bn: {
    subtitle: "আপনার অ্যাকাউন্ট ও কেয়ার তথ্য পরিচালনা করুন",
    languageLabel: "ভাষা",
    careTags: "কেয়ার ট্যাগ",
    preferences: "পছন্দ",
    detailsKicker: "তথ্য",
    detailsTitle: "মৌলিক তথ্য",
    detailsDescription:
      "নাম, ফোন, বয়স, লিঙ্গ, ভাষা, স্বাস্থ্য সমস্যা এবং অ্যালার্জি, Save ট্যাপ করার পর আপনার SwasthAI প্রোফাইলে MongoDB-তে সেভ হয়।",
    emailNote:
      "ইমেল Clerk দ্বারা পরিচালিত হয় এবং আপনার SwasthAI প্রোফাইলে সিঙ্ক করা থাকে।",
    selectGender: "নির্বাচন করুন",
    healthKicker: "স্বাস্থ্য",
    safetyKicker: "নিরাপত্তা",
    suggestions: "পরামর্শ",
    noConditions: "কোনও স্বাস্থ্য সমস্যা যোগ করা হয়নি",
    noAllergies: "কোনও অ্যালার্জি যোগ করা হয়নি",
    conditionsHint:
      "সাধারণ কোনও সমস্যা দ্রুত যোগ করতে ট্যাপ করুন, বা এটিকে একটি রেফারেন্স তালিকা হিসেবে ব্যবহার করুন।",
    allergiesHint:
      "সাধারণ অ্যালার্জি দ্রুত যোগ করুন, বা এটিকে একটি সেফটি চেকলিস্ট হিসেবে রাখুন।",
    profileUpdated: "প্রোফাইল আপডেট হয়েছে!",
  },
};

function createFormData(user) {
  return {
    name: user?.name || "",
    phone: user?.phone || "",
    age: user?.age || "",
    gender: user?.gender || "",
    chronicConditions: user?.chronicConditions?.join(", ") || "",
    allergies: user?.allergies?.join(", ") || "",
  };
}

export default function ProfilePageRefined() {
  const navigate = useNavigate();
  const { t, currentLanguage, setLanguage, availableLanguages } = useLanguage();
  const { user, updateProfile, logout } = useAuth();
  const { theme } = useTheme();
  const copy = profileCopy[currentLanguage] || profileCopy.en;
  const isDark = theme === "dark";

  const [formData, setFormData] = useState(() => createFormData(user));
  const [loading, setLoading] = useState(false);
  const [newCondition, setNewCondition] = useState("");
  const [newAllergy, setNewAllergy] = useState("");

  useEffect(() => {
    setFormData(createFormData(user));
  }, [user]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((currentFormData) => ({
      ...currentFormData,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);

    const userData = {
      ...formData,
      age: parseInt(formData.age, 10) || undefined,
      chronicConditions: parseListInput(formData.chronicConditions),
      allergies: parseListInput(formData.allergies),
      language: currentLanguage,
      profileIntakeCompleted: true,
    };

    const result = await updateProfile(userData);

    if (result?.success === false) {
      toast.error(result.message || t("error"));
      setLoading(false);
      return;
    }

    toast.success(copy.profileUpdated);
    setLoading(false);
  };

  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  const addListValue = (field, value) => {
    const trimmedValue = value.trim();

    if (!trimmedValue) {
      return false;
    }

    let valueWasAdded = false;

    setFormData((currentFormData) => {
      const currentValues = parseListInput(currentFormData[field]);

      if (hasListValue(currentValues, trimmedValue)) {
        return currentFormData;
      }

      valueWasAdded = true;

      return {
        ...currentFormData,
        [field]: formatListInput([...currentValues, trimmedValue]),
      };
    });

    return valueWasAdded;
  };

  const removeListValue = (field, valueToRemove) => {
    setFormData((currentFormData) => {
      const updatedValues = parseListInput(currentFormData[field]).filter(
        (value) => normalizeListValue(value) !== normalizeListValue(valueToRemove),
      );

      return {
        ...currentFormData,
        [field]: formatListInput(updatedValues),
      };
    });
  };

  const addCondition = () => {
    if (addListValue("chronicConditions", newCondition)) {
      setNewCondition("");
    }
  };

  const addAllergy = () => {
    if (addListValue("allergies", newAllergy)) {
      setNewAllergy("");
    }
  };

  const removeCondition = (conditionToRemove) => {
    removeListValue("chronicConditions", conditionToRemove);
  };

  const removeAllergy = (allergyToRemove) => {
    removeListValue("allergies", allergyToRemove);
  };

  const conditions = parseListInput(formData.chronicConditions);
  const allergies = parseListInput(formData.allergies);
  const suggestedConditions = PROFILE_CONDITION_SUGGESTIONS.filter(
    (condition) => !hasListValue(conditions, condition),
  );
  const suggestedAllergies = PROFILE_ALLERGY_SUGGESTIONS.filter(
    (allergy) => !hasListValue(allergies, allergy),
  );

  const selectedLanguage =
    availableLanguages.find((language) => language.code === currentLanguage) ||
    availableLanguages[0];

  const inputClassName =
    "w-full rounded-2xl border border-[var(--border-color)] bg-[var(--input-bg)] px-4 py-3.5 text-[var(--text-primary)] shadow-sm transition-all duration-300 placeholder:text-[var(--text-tertiary)] focus:border-teal-400/45 focus:outline-none focus:ring-4 focus:ring-teal-500/10";
  const actionButtonClassName =
    "inline-flex h-12 w-12 items-center justify-center rounded-2xl text-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500/30 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-teal-400/30 dark:focus-visible:ring-offset-[#0d2228]";
  const getLanguageButtonStyle = (active) =>
    active
      ? {
          background:
            "linear-gradient(135deg, #0f766e 0%, #14b8a6 58%, #38bdf8 100%)",
          color: "#ffffff",
          borderColor: "transparent",
          boxShadow: isDark
            ? "0 18px 32px -20px rgba(45, 212, 191, 0.4)"
            : "0 18px 32px -20px rgba(14, 165, 164, 0.28)",
        }
      : {
          background: "var(--surface-muted)",
          color: "var(--text-primary)",
          borderColor: "var(--border-color)",
          boxShadow: isDark
            ? "0 16px 30px -24px rgba(1, 12, 18, 0.52)"
            : "0 16px 30px -24px rgba(17, 46, 60, 0.12)",
        };

  return (
    <div className="space-y-6 pb-8">
      <div className="section-entrance-soft flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="icon-badge h-12 w-12 rounded-2xl">
            <Settings size={24} className="text-white" />
          </div>
          <div>
            <h1 className="page-title">{t("profile")}</h1>
            <p className="page-subtitle">{copy.subtitle}</p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          className="btn-logout focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400/30 dark:focus-visible:ring-rose-300/30"
        >
          <span className="btn-logout-icon" aria-hidden="true">
            <LogOut size={16} />
          </span>
          {t("logout")}
        </button>
      </div>

      <section className="surface-hero p-6 text-white sm:p-7">
        <div className="relative z-10 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-24 w-24 items-center justify-center rounded-[1.75rem] border border-white/20 bg-white/15 backdrop-blur-md shadow-[0_22px_40px_-24px_rgba(8,47,73,0.42)]">
              <User size={46} className="text-white" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-white/70">
                {t("your_profile")}
              </p>
              <h2 className="mt-2 text-2xl font-bold">
                {user?.name || "Demo User"}
              </h2>
              <p className="mt-1 text-sm text-white/80">
                {user?.email || "demo@swasthai.com"}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:max-w-sm">
            <div className="rounded-2xl border border-white/16 bg-white/10 p-3 backdrop-blur-sm">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/68">
                {copy.languageLabel}
              </p>
              <p className="mt-2 text-base font-semibold">
                {selectedLanguage?.nativeName || currentLanguage.toUpperCase()}
              </p>
            </div>
            <div className="rounded-2xl border border-white/16 bg-white/10 p-3 backdrop-blur-sm">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/68">
                {copy.careTags}
              </p>
              <p className="mt-2 text-base font-semibold">
                {conditions.length + allergies.length}
              </p>
            </div>
          </div>
        </div>
      </section>

      <form onSubmit={handleSubmit} className="space-y-5">
        <section className="surface-card p-5">
          <div className="mb-4 flex items-center gap-3">
            <div className="icon-badge h-10 w-10 rounded-xl">
              <Globe size={18} className="text-white" />
            </div>
            <div>
              <p className="section-kicker">{copy.preferences}</p>
              <h2 className="section-title">{languageHeading}</h2>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            {availableLanguages.map((language) => {
              const isActive = currentLanguage === language.code;

              return (
                <button
                  key={language.code}
                  type="button"
                  onClick={() => setLanguage(language.code)}
                  className="rounded-2xl border p-4 text-left transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500/25"
                  style={getLanguageButtonStyle(isActive)}
                >
                  <div className="flex items-start gap-3">
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-sm font-bold ${
                        isActive
                          ? "bg-white/12 text-white"
                          : "bg-[var(--surface-highlight)] text-[var(--brand-strong)]"
                      }`}
                    >
                      {languageBadges[language.code] || language.code.toUpperCase()}
                    </span>
                    <div>
                      <p
                        className={`text-sm font-semibold ${
                          isActive ? "text-white" : "text-[var(--text-primary)]"
                        }`}
                      >
                        {language.nativeName}
                      </p>
                      <p
                        className={`mt-1 text-xs ${
                          isActive
                            ? "text-white/75"
                            : "text-[var(--text-secondary)]"
                        }`}
                      >
                        {language.name}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        <section className="surface-card space-y-4 p-5">
          <div className="flex items-center gap-3">
            <div className="icon-badge-sky h-10 w-10 rounded-xl">
              <User size={18} className="text-white" />
            </div>
            <div>
              <p className="section-kicker">{copy.detailsKicker}</p>
              <h2 className="section-title">{copy.detailsTitle}</h2>
            </div>
          </div>

          <p className="text-sm leading-6 text-[var(--text-secondary)]">
            {copy.detailsDescription}
          </p>

          <div>
            <label className="mb-2 block text-sm font-semibold text-[var(--text-primary)]">
              {t("name")}
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className={inputClassName}
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-[var(--text-primary)]">
              {t("email")}
            </label>
            <input
              type="email"
              value={user?.email || ""}
              readOnly
              className={`${inputClassName} cursor-not-allowed bg-[var(--surface-muted)] text-[var(--text-secondary)]`}
            />
            <p className="mt-2 text-xs text-[var(--text-tertiary)]">
              {copy.emailNote}
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-semibold text-[var(--text-primary)]">
                {t("age")}
              </label>
              <input
                type="number"
                name="age"
                value={formData.age}
                onChange={handleChange}
                className={inputClassName}
                min="1"
                max="120"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-[var(--text-primary)]">
                {t("gender")}
              </label>
              <select
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                className={inputClassName}
              >
                <option value="">{copy.selectGender}</option>
                <option value="male">{t("male")}</option>
                <option value="female">{t("female")}</option>
                <option value="other">{t("other")}</option>
              </select>
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-[var(--text-primary)]">
              {t("phone")}
            </label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className={inputClassName}
            />
          </div>
        </section>

        <section className="surface-card space-y-4 p-5">
          <div className="flex items-center gap-3">
            <div className="icon-badge-sky h-10 w-10 rounded-xl">
              <Heart size={18} className="text-white" />
            </div>
            <div>
              <p className="section-kicker">{copy.healthKicker}</p>
              <h2 className="section-title">{t("conditions")}</h2>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {conditions.length > 0 ? (
              conditions.map((condition) => (
                <span key={condition} className="chip-sky">
                  {condition}
                  <button
                    type="button"
                    onClick={() => removeCondition(condition)}
                    className="flex h-5 w-5 items-center justify-center rounded-full bg-white/75 text-current transition-all duration-200 hover:bg-white dark:bg-white/10 dark:hover:bg-white/18"
                    aria-label={`Remove ${condition}`}
                  >
                    <X size={12} />
                  </button>
                </span>
              ))
            ) : (
              <span className="text-sm text-[var(--text-tertiary)]">
                {copy.noConditions}
              </span>
            )}
          </div>

          <div className="flex gap-2">
            <input
              type="text"
              value={newCondition}
              onChange={(event) => setNewCondition(event.target.value)}
              placeholder={t("conditions_placeholder")}
              className={`${inputClassName} flex-1`}
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  event.preventDefault();
                  addCondition();
                }
              }}
            />
            <button
              type="button"
              onClick={addCondition}
              className={actionButtonClassName}
              style={{
                background:
                  "linear-gradient(135deg, #0369a1 0%, #0ea5e9 56%, #38bdf8 100%)",
                boxShadow: "0 18px 30px -18px rgba(14, 165, 233, 0.52)",
              }}
              aria-label="Add condition"
            >
              <Plus size={20} />
            </button>
          </div>

          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--text-tertiary)]">
              {copy.suggestions}
            </p>
            <p className="text-sm text-[var(--text-secondary)]">
              {copy.conditionsHint}
            </p>
            <div className="flex flex-wrap gap-2">
              {suggestedConditions.map((condition) => (
                <button
                  key={condition}
                  type="button"
                  onClick={() => addListValue("chronicConditions", condition)}
                  className="rounded-full border border-sky-200/60 bg-sky-50 px-3 py-1.5 text-sm font-medium text-sky-700 transition-all duration-300 hover:-translate-y-0.5 hover:border-sky-300 hover:bg-sky-100 dark:border-sky-900/60 dark:bg-sky-950/25 dark:text-sky-200 dark:hover:bg-sky-900/35"
                >
                  + {condition}
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="surface-card space-y-4 p-5">
          <div className="flex items-center gap-3">
            <div className="icon-badge-danger h-10 w-10 rounded-xl">
              <Shield size={18} className="text-white" />
            </div>
            <div>
              <p className="section-kicker">{copy.safetyKicker}</p>
              <h2 className="section-title">{t("allergies")}</h2>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {allergies.length > 0 ? (
              allergies.map((allergy) => (
                <span key={allergy} className="chip-danger">
                  <span className="text-xs" aria-hidden="true">
                    {"\u26A0\uFE0F"}
                  </span>
                  {allergy}
                  <button
                    type="button"
                    onClick={() => removeAllergy(allergy)}
                    className="flex h-5 w-5 items-center justify-center rounded-full bg-white/75 text-current transition-all duration-200 hover:bg-white dark:bg-white/10 dark:hover:bg-white/18"
                    aria-label={`Remove ${allergy}`}
                  >
                    <X size={12} />
                  </button>
                </span>
              ))
            ) : (
              <span className="text-sm text-[var(--text-tertiary)]">
                {copy.noAllergies}
              </span>
            )}
          </div>

          <div className="flex gap-2">
            <input
              type="text"
              value={newAllergy}
              onChange={(event) => setNewAllergy(event.target.value)}
              placeholder={t("allergies_placeholder")}
              className={`${inputClassName} flex-1`}
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  event.preventDefault();
                  addAllergy();
                }
              }}
            />
            <button
              type="button"
              onClick={addAllergy}
              className={actionButtonClassName}
              style={{
                background:
                  "linear-gradient(135deg, #dc2626 0%, #ef4444 56%, #f97316 100%)",
                boxShadow: "0 18px 30px -18px rgba(239, 68, 68, 0.46)",
              }}
              aria-label="Add allergy"
            >
              <Plus size={20} />
            </button>
          </div>

          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--text-tertiary)]">
              {copy.suggestions}
            </p>
            <p className="text-sm text-[var(--text-secondary)]">
              {copy.allergiesHint}
            </p>
            <div className="flex flex-wrap gap-2">
              {suggestedAllergies.map((allergy) => (
                <button
                  key={allergy}
                  type="button"
                  onClick={() => addListValue("allergies", allergy)}
                  className="rounded-full border border-red-200/60 bg-red-50 px-3 py-1.5 text-sm font-medium text-red-700 transition-all duration-300 hover:-translate-y-0.5 hover:border-red-300 hover:bg-red-100 dark:border-red-900/60 dark:bg-red-950/25 dark:text-red-200 dark:hover:bg-red-900/35"
                >
                  + {allergy}
                </button>
              ))}
            </div>
          </div>
        </section>

        <button
          type="submit"
          className="flex w-full items-center justify-center gap-2 rounded-2xl px-6 py-4 text-lg font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500/30"
          style={{
            background:
              "linear-gradient(135deg, #0f766e 0%, #14b8a6 58%, #38bdf8 100%)",
            boxShadow: "0 22px 40px -22px rgba(14, 165, 164, 0.5)",
          }}
          disabled={loading}
        >
          {loading ? (
            <div className="h-6 w-6 animate-spin rounded-full border-2 border-white/30 border-t-white" />
          ) : (
            <>
              <Save size={22} />
              {t("save")}
            </>
          )}
        </button>
      </form>
    </div>
  );
}
