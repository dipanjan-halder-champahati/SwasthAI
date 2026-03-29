import { useState } from "react";
import {
  FileText,
  Stethoscope,
  Pill,
  Calendar,
  Heart,
  Activity,
  TrendingUp,
  User,
  ChevronDown,
  ChevronUp,
  AlertTriangle,
} from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { useAuth } from "../context/AuthContext";
import { useHealth } from "../context/HealthContext";
import {
  buildSymptomHistoryMessages,
  getSymptomSectionLabels,
} from "../utils/symptomHistory";

const healthMemoryCopy = {
  en: {
    subtitle: "Your health journey at a glance",
    fallbackUser: "User",
    ageYears: (age) => `${age} years`,
    prescriptionsMetric: "Prescriptions",
    symptomChecksMetric: "Symptom checks",
    remindersMetric: "Reminders",
    prescriptionLabel: (index) => `Prescription #${index}`,
    medicinesCount: (count) => `${count} medicines`,
    prescriptionSummaryFallback: "Prescription analysis saved to your memory.",
    generalInstructions: "General instructions",
    warningsTitle: "Important warnings",
    ocrText: "OCR text",
    prescriptionEmpty: "Upload a prescription to get started",
    symptomLabel: (index) => `Symptom chat #${index}`,
    emergency: "Emergency",
    symptomEmpty: "Check your symptoms to build your health history",
  },
  hi: {
    subtitle: "एक नज़र में आपकी स्वास्थ्य यात्रा",
    fallbackUser: "उपयोगकर्ता",
    ageYears: (age) => `${age} वर्ष`,
    prescriptionsMetric: "पर्चियाँ",
    symptomChecksMetric: "लक्षण जांच",
    remindersMetric: "रिमाइंडर",
    prescriptionLabel: (index) => `पर्ची #${index}`,
    medicinesCount: (count) => `${count} दवाएँ`,
    prescriptionSummaryFallback: "पर्ची का विश्लेषण आपकी मेमोरी में सेव है।",
    generalInstructions: "सामान्य निर्देश",
    warningsTitle: "महत्वपूर्ण चेतावनियाँ",
    ocrText: "OCR टेक्स्ट",
    prescriptionEmpty: "शुरू करने के लिए एक पर्ची अपलोड करें",
    symptomLabel: (index) => `लक्षण चैट #${index}`,
    emergency: "आपात स्थिति",
    symptomEmpty: "अपना हेल्थ इतिहास बनाने के लिए लक्षण जांचें",
  },
  bn: {
    subtitle: "এক নজরে আপনার স্বাস্থ্যযাত্রা",
    fallbackUser: "ব্যবহারকারী",
    ageYears: (age) => `${age} বছর`,
    prescriptionsMetric: "প্রেসক্রিপশন",
    symptomChecksMetric: "লক্ষণ পরীক্ষা",
    remindersMetric: "রিমাইন্ডার",
    prescriptionLabel: (index) => `প্রেসক্রিপশন #${index}`,
    medicinesCount: (count) => `${count}টি ওষুধ`,
    prescriptionSummaryFallback: "প্রেসক্রিপশন বিশ্লেষণ আপনার মেমোরিতে সেভ আছে।",
    generalInstructions: "সাধারণ নির্দেশনা",
    warningsTitle: "গুরুত্বপূর্ণ সতর্কতা",
    ocrText: "OCR টেক্সট",
    prescriptionEmpty: "শুরু করতে একটি প্রেসক্রিপশন আপলোড করুন",
    symptomLabel: (index) => `লক্ষণ চ্যাট #${index}`,
    emergency: "জরুরি অবস্থা",
    symptomEmpty: "আপনার স্বাস্থ্য ইতিহাস গড়তে লক্ষণ পরীক্ষা করুন",
  },
};

export default function HealthMemoryPage() {
  const { t, currentLanguage, displayLocale } = useLanguage();
  const { user } = useAuth();
  const { prescriptions, symptoms, reminders } = useHealth();
  const copy = healthMemoryCopy[currentLanguage] || healthMemoryCopy.en;
  const symptomSectionLabels = getSymptomSectionLabels(currentLanguage);

  const [activeTab, setActiveTab] = useState("prescriptions");
  const [expandedPrescriptionId, setExpandedPrescriptionId] = useState(null);
  const [expandedSymptomId, setExpandedSymptomId] = useState(null);

  const tabs = [
    {
      id: "prescriptions",
      label: t("past_prescriptions"),
      icon: FileText,
    },
    {
      id: "symptoms",
      label: t("past_symptoms"),
      icon: Stethoscope,
    },
  ];

  const formatDate = (dateString) =>
    new Intl.DateTimeFormat(displayLocale, {
      day: "numeric",
      month: "short",
      year: "numeric",
    }).format(new Date(dateString));

  return (
    <div className="space-y-6">
      <div className="section-entrance-soft flex items-center gap-3">
        <div className="icon-badge-sky h-12 w-12 rounded-2xl">
          <Heart size={24} className="text-white" />
        </div>
        <div>
          <h1 className="page-title">{t("health_memory")}</h1>
          <p className="page-subtitle">{copy.subtitle}</p>
        </div>
      </div>

      <div className="section-entrance surface-card p-6">
        <div className="mb-5 flex items-center gap-4">
          <div className="surface-panel flex h-16 w-16 items-center justify-center rounded-2xl">
            <User size={32} className="text-[var(--brand-strong)]" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-[var(--text-primary)]">
              {user?.name || copy.fallbackUser}
            </h2>
            <p className="text-sm text-[var(--text-secondary)]">
              {user?.age ? copy.ageYears(user.age) : ""}
              {user?.age && user?.gender ? " | " : ""}
              {user?.gender ? t(user.gender) : ""}
            </p>
          </div>
        </div>

        {(user?.chronicConditions?.length > 0 || user?.allergies?.length > 0) && (
          <div
            className="space-y-4 border-t pt-4"
            style={{ borderColor: "var(--border-color)" }}
          >
            {user?.chronicConditions?.length > 0 && (
              <div>
                <span className="section-kicker">{t("conditions")}</span>
                <div className="mt-2 flex flex-wrap gap-2">
                  {user.chronicConditions.map((condition) => (
                    <span key={condition} className="chip-sky">
                      {condition}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {user?.allergies?.length > 0 && (
              <div>
                <span className="section-kicker">{t("allergies")}</span>
                <div className="mt-2 flex flex-wrap gap-2">
                  {user.allergies.map((allergy) => (
                    <span key={allergy} className="chip-danger">
                      <span className="text-xs">!</span> {allergy}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      <div className="grid grid-cols-3 gap-3">
        <div
          className="metric-card metric-card-info section-entrance flex flex-col items-center"
          style={{ animationDelay: "60ms" }}
        >
          <div className="icon-badge-sky mb-2 h-10 w-10 rounded-xl">
            <FileText size={20} className="text-white" />
          </div>
          <div className="text-2xl font-bold text-[var(--text-primary)]">
            {prescriptions.length}
          </div>
          <div className="text-xs font-medium text-[var(--text-secondary)]">
            {copy.prescriptionsMetric}
          </div>
        </div>
        <div
          className="metric-card metric-card-success section-entrance flex flex-col items-center"
          style={{ animationDelay: "110ms" }}
        >
          <div className="icon-badge mb-2 h-10 w-10 rounded-xl">
            <Activity size={20} className="text-white" />
          </div>
          <div className="text-2xl font-bold text-[var(--text-primary)]">
            {symptoms.length}
          </div>
          <div className="text-xs font-medium text-[var(--text-secondary)]">
            {copy.symptomChecksMetric}
          </div>
        </div>
        <div
          className="metric-card metric-card-warning section-entrance flex flex-col items-center"
          style={{ animationDelay: "160ms" }}
        >
          <div className="icon-badge-accent mb-2 h-10 w-10 rounded-xl">
            <Pill size={20} className="text-white" />
          </div>
          <div className="text-2xl font-bold text-[var(--text-primary)]">
            {reminders.length}
          </div>
          <div className="text-xs font-medium text-[var(--text-secondary)]">
            {copy.remindersMetric}
          </div>
        </div>
      </div>

      <div className="segmented-control section-entrance" style={{ animationDelay: "210ms" }}>
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`segmented-tab ${activeTab === tab.id ? "segmented-tab-active" : ""}`}
          >
            <tab.icon
              size={18}
              className={activeTab === tab.id ? "text-[var(--brand-strong)]" : ""}
            />
            <span className="hidden sm:inline">{tab.label}</span>
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {activeTab === "prescriptions" && (
          <>
            {prescriptions.length > 0 ? (
              prescriptions.map((rx, index) => {
                const isExpanded = expandedPrescriptionId === rx.id;

                return (
                  <div
                    key={rx.id}
                    className="section-entrance surface-card overflow-hidden"
                    style={{ animationDelay: `${index * 60}ms` }}
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedPrescriptionId((currentId) =>
                          currentId === rx.id ? null : rx.id,
                        )
                      }
                      className="flex w-full items-start gap-4 p-5 text-left"
                    >
                      <div className="icon-badge-sky h-12 w-12 shrink-0 rounded-2xl">
                        <FileText size={22} className="text-white" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="mb-2 flex flex-wrap items-center gap-2">
                          <h3 className="font-bold text-[var(--text-primary)]">
                            {copy.prescriptionLabel(prescriptions.length - index)}
                          </h3>
                          <span className="chip">
                            <Calendar size={12} />
                            {formatDate(rx.date)}
                          </span>
                          {rx.medicines?.length > 0 && (
                            <span className="chip">{copy.medicinesCount(rx.medicines.length)}</span>
                          )}
                        </div>
                        <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                          {rx.summary || copy.prescriptionSummaryFallback}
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
                        className="space-y-4 border-t px-5 pb-5 pt-4"
                        style={{ borderColor: "var(--border-color)" }}
                      >
                        {rx.generalInstructions?.length > 0 && (
                          <div className="surface-panel rounded-xl p-4">
                            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--text-tertiary)]">
                              {copy.generalInstructions}
                            </p>
                            <ul className="mt-2 space-y-2 text-sm text-[var(--text-secondary)]">
                              {rx.generalInstructions.map((instruction, instructionIndex) => (
                                <li key={instructionIndex} className="flex items-start gap-2">
                                  <span className="mt-1 text-[var(--brand)]">-</span>
                                  <span>{instruction}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {rx.medicines?.length > 0 && (
                          <div className="grid gap-3">
                            {rx.medicines.map((medicine, medicineIndex) => (
                              <div key={`${rx.id}-${medicineIndex}`} className="surface-panel rounded-xl p-4">
                                <div className="flex items-start gap-3">
                                  <div className="icon-badge-accent h-10 w-10 shrink-0 rounded-xl">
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
                                          <div className="text-xs text-[var(--text-tertiary)]">
                                            {t("dosage")}
                                          </div>
                                          <div className="mt-1 text-sm text-[var(--text-primary)]">
                                            {medicine.dosage}
                                          </div>
                                        </div>
                                      )}
                                      {medicine.howToTake && (
                                        <div className="surface-outline rounded-xl p-3">
                                          <div className="text-xs text-[var(--text-tertiary)]">
                                            {t("how_to_take")}
                                          </div>
                                          <div className="mt-1 text-sm text-[var(--text-primary)]">
                                            {medicine.howToTake}
                                          </div>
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
                                  <span className="mt-1">-</span>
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
              })
            ) : (
              <div className="empty-state section-entrance">
                <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-3xl bg-[var(--surface-highlight)]">
                  <FileText size={40} className="text-[var(--text-tertiary)]" />
                </div>
                <p className="font-semibold text-[var(--text-primary)]">{t("no_history")}</p>
                <p className="mt-1 text-sm text-[var(--text-tertiary)]">
                  {copy.prescriptionEmpty}
                </p>
              </div>
            )}
          </>
        )}

        {activeTab === "symptoms" && (
          <>
            {symptoms.length > 0 ? (
              symptoms.map((session, index) => {
                const isExpanded = expandedSymptomId === session.id;
                const conversation = buildSymptomHistoryMessages(
                  session,
                  symptomSectionLabels,
                  t("disclaimer_text"),
                  t("disclaimer"),
                );

                return (
                  <div
                    key={session.id}
                    className="section-entrance surface-card overflow-hidden"
                    style={{ animationDelay: `${index * 60}ms` }}
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedSymptomId((currentId) =>
                          currentId === session.id ? null : session.id,
                        )
                      }
                      className="flex w-full items-start gap-4 p-5 text-left"
                    >
                      <div
                        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl shadow-lg ${
                          session.isEmergency
                            ? "bg-gradient-to-br from-red-500 to-red-600 shadow-red-500/30"
                            : "bg-gradient-to-br from-green-500 to-green-600 shadow-green-500/30"
                        }`}
                      >
                        <Stethoscope size={22} className="text-white" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="mb-2 flex flex-wrap items-center gap-2">
                          <h3 className="font-bold text-[var(--text-primary)]">
                            {copy.symptomLabel(symptoms.length - index)}
                          </h3>
                          <span className="chip">
                            <Calendar size={12} />
                            {formatDate(session.date)}
                          </span>
                          {session.analysis?.urgencyLevel && (
                            <span
                              className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold ${
                                session.analysis.urgencyLevel === "high"
                                || session.analysis.urgencyLevel === "emergency"
                                  ? "status-danger"
                                  : session.analysis.urgencyLevel === "medium"
                                    ? "status-warning"
                                    : "status-success"
                              }`}
                            >
                              <TrendingUp size={12} />
                              {session.analysis.urgencyLevel.toUpperCase()}
                            </span>
                          )}
                        </div>
                        <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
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
                        className="space-y-3 border-t px-5 pb-5 pt-4"
                        style={{ borderColor: "var(--border-color)" }}
                      >
                        {conversation.map((message, messageIndex) => (
                          <div
                            key={`${session.id}-${message.role}-${messageIndex}`}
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
                                    {copy.emergency}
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
              })
            ) : (
              <div className="empty-state section-entrance">
                <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-3xl bg-[var(--surface-highlight)]">
                  <Stethoscope size={40} className="text-[var(--text-tertiary)]" />
                </div>
                <p className="font-semibold text-[var(--text-primary)]">{t("no_history")}</p>
                <p className="mt-1 text-sm text-[var(--text-tertiary)]">
                  {copy.symptomEmpty}
                </p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
