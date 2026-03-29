import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Heart, Plus, Shield, Sparkles, User, X } from "lucide-react";
import {
  PROFILE_ALLERGY_SUGGESTIONS,
  PROFILE_CONDITION_SUGGESTIONS,
} from "../../constants/profileSuggestions";
import { useLanguage } from "../../context/LanguageContext";
import { useTheme } from "../../context/ThemeContext";
import {
  dedupeListValues,
  hasListValue,
  normalizeListValue,
} from "../../utils/profileListUtils";

function addUniqueListValue(values, candidate) {
  const trimmedValue = candidate.trim();

  if (!trimmedValue || hasListValue(values, trimmedValue)) {
    return values;
  }

  return dedupeListValues([...values, trimmedValue]);
}

function removeListValue(values, valueToRemove) {
  return values.filter(
    (value) => normalizeListValue(value) !== normalizeListValue(valueToRemove),
  );
}

function EmptyState({ label }) {
  return (
    <div className="rounded-2xl border border-dashed border-[var(--border-color)] bg-[var(--surface-muted)] px-4 py-3 text-sm text-[var(--text-tertiary)]">
      {label}
    </div>
  );
}

const intakeCopy = {
  en: {
    badge: "First-time care setup",
    title: "Add your age, gender, conditions, and allergies once",
    description:
      "These details are saved directly to your profile so future health guidance feels more relevant from the start. If something does not apply to you, you can leave it blank and continue.",
    profileSyncKicker: "Profile sync",
    profileSyncTitle: "Saved automatically to your care profile",
    basicsKicker: "Basics",
    basicsTitle: "Age and gender",
    basicsDescription:
      "A little context helps SwasthAI tailor symptom and medicine guidance more safely.",
    conditionsKicker: "Health",
    conditionsTitle: "Care context",
    safetyKicker: "Safety",
    selectGender: "Select gender",
    noConditions: "No conditions added",
    addCondition: "Add condition",
    noAllergies: "No allergies added",
    addAllergy: "Add allergy",
    suggestions: "Suggestions",
    conditionHint:
      "Tap to add a common condition or use the list as a quick reference.",
    allergyHint:
      "Tap to add a common allergy or keep these as a safety checklist.",
    footer:
      "You can always refine these details later from Profile, but after this save the popup will not interrupt future logins.",
    save: "Save and continue",
  },
  hi: {
    badge: "पहली बार केयर सेटअप",
    title: "अपनी आयु, लिंग, स्वास्थ्य स्थितियाँ और एलर्जी एक बार जोड़ें",
    description:
      "ये विवरण सीधे आपकी प्रोफ़ाइल में सेव हो जाएंगे ताकि आगे की स्वास्थ्य जानकारी शुरुआत से ही अधिक उपयोगी लगे। जो जानकारी लागू नहीं होती, उसे खाली छोड़कर भी आगे बढ़ सकते हैं।",
    profileSyncKicker: "प्रोफ़ाइल सिंक",
    profileSyncTitle: "आपकी केयर प्रोफ़ाइल में अपने-आप सेव होगा",
    basicsKicker: "बुनियादी जानकारी",
    basicsTitle: "आयु और लिंग",
    basicsDescription:
      "थोड़ी-सी पृष्ठभूमि SwasthAI को लक्षण और दवा संबंधी जानकारी अधिक सुरक्षित ढंग से देने में मदद करती है।",
    conditionsKicker: "स्वास्थ्य",
    conditionsTitle: "देखभाल संदर्भ",
    safetyKicker: "सुरक्षा",
    selectGender: "लिंग चुनें",
    noConditions: "कोई स्वास्थ्य स्थिति नहीं जोड़ी गई",
    addCondition: "स्थिति जोड़ें",
    noAllergies: "कोई एलर्जी नहीं जोड़ी गई",
    addAllergy: "एलर्जी जोड़ें",
    suggestions: "सुझाव",
    conditionHint:
      "कोई सामान्य स्थिति जल्दी से जोड़ने के लिए टैप करें या इसे संदर्भ सूची की तरह इस्तेमाल करें।",
    allergyHint:
      "सामान्य एलर्जी जल्दी से जोड़ें या इसे सुरक्षा चेकलिस्ट की तरह रखें।",
    footer:
      "आप बाद में Profile से इन विवरणों को बदल सकते हैं, लेकिन इस सेव के बाद यह पॉपअप अगली लॉगिन पर फिर बाधा नहीं बनेगा।",
    save: "सेव करके आगे बढ़ें",
  },
  bn: {
    badge: "প্রথমবার কেয়ার সেটআপ",
    title: "একবারে আপনার বয়স, লিঙ্গ, স্বাস্থ্য সমস্যা ও অ্যালার্জি যোগ করুন",
    description:
      "এই তথ্যগুলো সরাসরি আপনার প্রোফাইলে সেভ হবে, যাতে পরের বার থেকে স্বাস্থ্য-সহায়তা আরও প্রাসঙ্গিক হয়। যেটা প্রযোজ্য নয়, সেটা ফাঁকা রেখেও এগোতে পারেন।",
    profileSyncKicker: "প্রোফাইল সিঙ্ক",
    profileSyncTitle: "আপনার কেয়ার প্রোফাইলে স্বয়ংক্রিয়ভাবে সেভ হবে",
    basicsKicker: "মৌলিক তথ্য",
    basicsTitle: "বয়স ও লিঙ্গ",
    basicsDescription:
      "অল্প কিছু প্রেক্ষাপট SwasthAI-কে লক্ষণ ও ওষুধ সংক্রান্ত সহায়তা আরও নিরাপদভাবে দিতে সাহায্য করে।",
    conditionsKicker: "স্বাস্থ্য",
    conditionsTitle: "কেয়ার প্রেক্ষাপট",
    safetyKicker: "নিরাপত্তা",
    selectGender: "লিঙ্গ নির্বাচন করুন",
    noConditions: "কোনও স্বাস্থ্য সমস্যা যোগ করা হয়নি",
    addCondition: "সমস্যা যোগ করুন",
    noAllergies: "কোনও অ্যালার্জি যোগ করা হয়নি",
    addAllergy: "অ্যালার্জি যোগ করুন",
    suggestions: "পরামর্শ",
    conditionHint:
      "সাধারণ কোনও সমস্যা দ্রুত যোগ করতে ট্যাপ করুন, বা এটিকে একটি রেফারেন্স তালিকা হিসেবে ব্যবহার করুন।",
    allergyHint:
      "সাধারণ অ্যালার্জি দ্রুত যোগ করুন, বা এটিকে একটি সেফটি চেকলিস্ট হিসেবে রাখুন।",
    footer:
      "পরে Profile থেকে এই তথ্যগুলো বদলাতে পারবেন, তবে একবার সেভ করার পর এই পপআপ ভবিষ্যতের লগইনে আর বাধা দেবে না।",
    save: "সেভ করে এগিয়ে যান",
  },
};

export default function FirstLoginHealthIntakeModal({
  open,
  initialAge = "",
  initialGender = "",
  initialConditions = [],
  initialAllergies = [],
  onSave,
  saving = false,
}) {
  const { t, currentLanguage } = useLanguage();
  const { theme } = useTheme();
  const copy = intakeCopy[currentLanguage] || intakeCopy.en;
  const isDark = theme === "dark";
  const [age, setAge] = useState(() =>
    initialAge === null || initialAge === undefined ? "" : String(initialAge),
  );
  const [gender, setGender] = useState(() => initialGender || "");
  const [conditions, setConditions] = useState(() =>
    dedupeListValues(initialConditions),
  );
  const [allergies, setAllergies] = useState(() =>
    dedupeListValues(initialAllergies),
  );
  const [conditionInput, setConditionInput] = useState("");
  const [allergyInput, setAllergyInput] = useState("");

  useEffect(() => {
    if (!open) {
      return;
    }

    setAge(initialAge === null || initialAge === undefined ? "" : String(initialAge));
    setGender(initialGender || "");
    setConditions(dedupeListValues(initialConditions));
    setAllergies(dedupeListValues(initialAllergies));
    setConditionInput("");
    setAllergyInput("");
  }, [initialAge, initialAllergies, initialConditions, initialGender, open]);

  useEffect(() => {
    if (!open) {
      return undefined;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  const suggestedConditions = useMemo(
    () =>
      PROFILE_CONDITION_SUGGESTIONS.filter(
        (condition) => !hasListValue(conditions, condition),
      ),
    [conditions],
  );
  const suggestedAllergies = useMemo(
    () =>
      PROFILE_ALLERGY_SUGGESTIONS.filter(
        (allergy) => !hasListValue(allergies, allergy),
      ),
    [allergies],
  );

  const modalSurfaceStyle = isDark
    ? {
        background:
          "linear-gradient(180deg, rgba(8, 24, 29, 0.96), rgba(7, 21, 27, 0.94))",
        borderColor: "rgba(68, 110, 118, 0.28)",
        boxShadow:
          "0 34px 80px -34px rgba(2, 12, 18, 0.8), 0 0 0 1px rgba(45, 212, 191, 0.06)",
      }
    : {
        background:
          "linear-gradient(180deg, rgba(255, 255, 255, 0.96), rgba(247, 251, 253, 0.94))",
        borderColor: "rgba(255, 255, 255, 0.72)",
        boxShadow:
          "0 34px 80px -34px rgba(17, 46, 60, 0.26), 0 0 0 1px rgba(255, 255, 255, 0.34)",
      };
  const heroStyle = isDark
    ? {
        background:
          "linear-gradient(135deg, rgba(7, 68, 78, 0.98) 0%, rgba(15, 118, 110, 0.96) 56%, rgba(14, 165, 164, 0.94) 100%)",
      }
    : {
        background:
          "linear-gradient(135deg, rgba(15, 118, 110, 0.98) 0%, rgba(20, 184, 166, 0.96) 52%, rgba(56, 189, 248, 0.94) 100%)",
      };

  const handleSave = async (event) => {
    event.preventDefault();
    await onSave({
      age: Number.parseInt(age, 10) || undefined,
      gender: gender || undefined,
      chronicConditions: conditions,
      allergies,
    });
  };

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-[90] flex items-end justify-center p-3 sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="absolute inset-0 bg-slate-950/30 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          <motion.form
            onSubmit={handleSave}
            role="dialog"
            aria-modal="true"
            aria-labelledby="first-login-health-intake-title"
            className="relative z-10 flex max-h-[min(92vh,54rem)] w-full max-w-5xl flex-col overflow-hidden rounded-[2rem] border backdrop-blur-2xl"
            style={modalSurfaceStyle}
            initial={{ opacity: 0, y: 30, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.24, ease: "easeOut" }}
          >
            <div
              className="relative shrink-0 overflow-hidden border-b border-white/12 px-5 py-5 text-white sm:px-7 sm:py-6"
              style={heroStyle}
            >
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.24),transparent_30%),linear-gradient(130deg,transparent_10%,rgba(255,255,255,0.08)_48%,transparent_84%)]" />

              <div className="relative z-10 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                <div className="max-w-2xl">
                  <div className="inline-flex items-center gap-2 rounded-full border border-white/18 bg-white/10 px-3 py-1.5 text-sm font-semibold backdrop-blur-sm">
                    <Sparkles size={14} />
                    {copy.badge}
                  </div>
                  <h2
                    id="first-login-health-intake-title"
                    className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl"
                  >
                    {copy.title}
                  </h2>
                  <p className="mt-3 max-w-xl text-sm leading-6 text-white/84 sm:text-base">
                    {copy.description}
                  </p>
                </div>

                <div className="rounded-[1.4rem] border border-white/16 bg-white/10 px-4 py-3 backdrop-blur-sm">
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/68">
                    {copy.profileSyncKicker}
                  </p>
                  <p className="mt-2 text-sm font-semibold text-white">
                    {copy.profileSyncTitle}
                  </p>
                </div>
              </div>
            </div>

            <div className="min-h-0 flex-1 overflow-y-auto px-4 py-4 sm:px-6 sm:py-6">
              <div className="grid gap-4 lg:grid-cols-3">
                <section className="surface-card space-y-4 p-5">
                  <div className="flex items-center gap-3">
                    <div className="icon-badge h-11 w-11 rounded-2xl">
                      <User size={18} className="text-white" />
                    </div>
                    <div>
                      <p className="section-kicker">{copy.basicsKicker}</p>
                      <h3 className="section-title">{copy.basicsTitle}</h3>
                    </div>
                  </div>

                  <p className="text-sm leading-6 text-[var(--text-secondary)]">
                    {copy.basicsDescription}
                  </p>

                  <div className="space-y-3">
                    <div>
                      <label className="mb-2 block text-sm font-semibold text-[var(--text-primary)]">
                        {t("age")}
                      </label>
                      <input
                        type="number"
                        min="1"
                        max="120"
                        value={age}
                        onChange={(event) => setAge(event.target.value)}
                        className="w-full rounded-2xl border border-[var(--border-color)] bg-[var(--input-bg)] px-4 py-3.5 text-[var(--text-primary)] shadow-sm transition-all duration-300 placeholder:text-[var(--text-tertiary)] focus:border-teal-400/45 focus:outline-none focus:ring-4 focus:ring-teal-500/10"
                      />
                    </div>

                    <div>
                      <label className="mb-2 block text-sm font-semibold text-[var(--text-primary)]">
                        {t("gender")}
                      </label>
                      <select
                        value={gender}
                        onChange={(event) => setGender(event.target.value)}
                        className="w-full rounded-2xl border border-[var(--border-color)] bg-[var(--input-bg)] px-4 py-3.5 text-[var(--text-primary)] shadow-sm transition-all duration-300 focus:border-teal-400/45 focus:outline-none focus:ring-4 focus:ring-teal-500/10"
                      >
                        <option value="">{copy.selectGender}</option>
                        <option value="male">{t("male")}</option>
                        <option value="female">{t("female")}</option>
                        <option value="other">{t("other")}</option>
                      </select>
                    </div>
                  </div>
                </section>

                <section className="surface-card space-y-4 p-5">
                  <div className="flex items-center gap-3">
                    <div className="icon-badge-sky h-11 w-11 rounded-2xl">
                      <Heart size={18} className="text-white" />
                    </div>
                    <div>
                      <p className="section-kicker">{copy.conditionsKicker}</p>
                      <h3 className="section-title">{copy.conditionsTitle}</h3>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex flex-wrap gap-2">
                      {conditions.length > 0 ? (
                        conditions.map((condition) => (
                          <span key={condition} className="chip-sky">
                            {condition}
                            <button
                              type="button"
                              onClick={() =>
                                setConditions((currentValues) =>
                                  removeListValue(currentValues, condition),
                                )
                              }
                              className="flex h-5 w-5 items-center justify-center rounded-full bg-white/75 text-current transition-all duration-200 hover:bg-white dark:bg-white/10 dark:hover:bg-white/18"
                              aria-label={`Remove ${condition}`}
                            >
                              <X size={12} />
                            </button>
                          </span>
                        ))
                      ) : (
                        <EmptyState label={copy.noConditions} />
                      )}
                    </div>

                    <input
                      type="text"
                      value={conditionInput}
                      onChange={(event) => setConditionInput(event.target.value)}
                      placeholder="e.g., Diabetes, Hypertension"
                      className="w-full rounded-2xl border border-[var(--border-color)] bg-[var(--input-bg)] px-4 py-3.5 text-[var(--text-primary)] shadow-sm transition-all duration-300 placeholder:text-[var(--text-tertiary)] focus:border-teal-400/45 focus:outline-none focus:ring-4 focus:ring-teal-500/10"
                      onKeyDown={(event) => {
                        if (event.key === "Enter") {
                          event.preventDefault();
                          setConditions((currentValues) =>
                            addUniqueListValue(currentValues, conditionInput),
                          );
                          setConditionInput("");
                        }
                      }}
                    />

                    <button
                      type="button"
                      onClick={() => {
                        setConditions((currentValues) =>
                          addUniqueListValue(currentValues, conditionInput),
                        );
                        setConditionInput("");
                      }}
                      className="inline-flex h-11 items-center justify-center gap-2 rounded-2xl border border-sky-200/70 bg-sky-50 px-4 text-sm font-semibold text-sky-700 transition-all duration-300 hover:-translate-y-0.5 hover:border-sky-300 hover:bg-sky-100 hover:shadow-lg dark:border-sky-900/60 dark:bg-sky-950/30 dark:text-sky-200 dark:hover:bg-sky-900/40"
                    >
                      <Plus size={16} />
                      {copy.addCondition}
                    </button>
                  </div>

                  <div className="space-y-2">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--text-tertiary)]">
                      {copy.suggestions}
                    </p>
                    <p className="text-sm text-[var(--text-secondary)]">
                      {copy.conditionHint}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {suggestedConditions.map((condition) => (
                        <button
                          key={condition}
                          type="button"
                          onClick={() =>
                            setConditions((currentValues) =>
                              addUniqueListValue(currentValues, condition),
                            )
                          }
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
                    <div className="icon-badge-danger h-11 w-11 rounded-2xl">
                      <Shield size={18} className="text-white" />
                    </div>
                    <div>
                      <p className="section-kicker">{copy.safetyKicker}</p>
                      <h3 className="section-title">{t("allergies")}</h3>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex flex-wrap gap-2">
                      {allergies.length > 0 ? (
                        allergies.map((allergy) => (
                          <span key={allergy} className="chip-danger">
                            {allergy}
                            <button
                              type="button"
                              onClick={() =>
                                setAllergies((currentValues) =>
                                  removeListValue(currentValues, allergy),
                                )
                              }
                              className="flex h-5 w-5 items-center justify-center rounded-full bg-white/75 text-current transition-all duration-200 hover:bg-white dark:bg-white/10 dark:hover:bg-white/18"
                              aria-label={`Remove ${allergy}`}
                            >
                              <X size={12} />
                            </button>
                          </span>
                        ))
                      ) : (
                        <EmptyState label={copy.noAllergies} />
                      )}
                    </div>

                    <input
                      type="text"
                      value={allergyInput}
                      onChange={(event) => setAllergyInput(event.target.value)}
                      placeholder="e.g., Penicillin, Peanuts"
                      className="w-full rounded-2xl border border-[var(--border-color)] bg-[var(--input-bg)] px-4 py-3.5 text-[var(--text-primary)] shadow-sm transition-all duration-300 placeholder:text-[var(--text-tertiary)] focus:border-teal-400/45 focus:outline-none focus:ring-4 focus:ring-teal-500/10"
                      onKeyDown={(event) => {
                        if (event.key === "Enter") {
                          event.preventDefault();
                          setAllergies((currentValues) =>
                            addUniqueListValue(currentValues, allergyInput),
                          );
                          setAllergyInput("");
                        }
                      }}
                    />

                    <button
                      type="button"
                      onClick={() => {
                        setAllergies((currentValues) =>
                          addUniqueListValue(currentValues, allergyInput),
                        );
                        setAllergyInput("");
                      }}
                      className="inline-flex h-11 items-center justify-center gap-2 rounded-2xl border border-red-200/70 bg-red-50 px-4 text-sm font-semibold text-red-700 transition-all duration-300 hover:-translate-y-0.5 hover:border-red-300 hover:bg-red-100 hover:shadow-lg dark:border-red-900/60 dark:bg-red-950/30 dark:text-red-200 dark:hover:bg-red-900/40"
                    >
                      <Plus size={16} />
                      {copy.addAllergy}
                    </button>
                  </div>

                  <div className="space-y-2">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--text-tertiary)]">
                      {copy.suggestions}
                    </p>
                    <p className="text-sm text-[var(--text-secondary)]">
                      {copy.allergyHint}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {suggestedAllergies.map((allergy) => (
                        <button
                          key={allergy}
                          type="button"
                          onClick={() =>
                            setAllergies((currentValues) =>
                              addUniqueListValue(currentValues, allergy),
                            )
                          }
                          className="rounded-full border border-red-200/60 bg-red-50 px-3 py-1.5 text-sm font-medium text-red-700 transition-all duration-300 hover:-translate-y-0.5 hover:border-red-300 hover:bg-red-100 dark:border-red-900/60 dark:bg-red-950/25 dark:text-red-200 dark:hover:bg-red-900/35"
                        >
                          + {allergy}
                        </button>
                      ))}
                    </div>
                  </div>
                </section>
              </div>
            </div>

            <div className="soft-divider shrink-0 flex flex-col gap-4 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
              <p className="max-w-2xl text-sm leading-6 text-[var(--text-secondary)]">
                {copy.footer}
              </p>

              <button
                type="submit"
                className="inline-flex min-w-[15rem] items-center justify-center gap-2 rounded-2xl px-5 py-3.5 text-base font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500/30 disabled:cursor-not-allowed disabled:opacity-80"
                style={{
                  background:
                    "linear-gradient(135deg, #0f766e 0%, #14b8a6 58%, #38bdf8 100%)",
                  boxShadow: "0 22px 40px -22px rgba(14, 165, 164, 0.5)",
                }}
                disabled={saving}
              >
                {saving ? (
                  <div className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                ) : (
                  <>
                    <Sparkles size={18} />
                    {copy.save}
                  </>
                )}
              </button>
            </div>
          </motion.form>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
