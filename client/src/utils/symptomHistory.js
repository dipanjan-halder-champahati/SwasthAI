const symptomSectionLabels = {
  en: {
    possibleCauses: "Possible causes",
    immediateAdvice: "What to do now",
    homeRemedies: "Home remedies",
    whenToSeeDoctor: "See a doctor if",
    warnings: "Keep in mind",
  },
  hi: {
    possibleCauses: "संभावित कारण",
    immediateAdvice: "अभी क्या करें",
    homeRemedies: "घरेलू उपाय",
    whenToSeeDoctor: "डॉक्टर से कब मिलें",
    warnings: "ध्यान रखें",
  },
  bn: {
    possibleCauses: "সম্ভাব্য কারণ",
    immediateAdvice: "এখন কী করবেন",
    homeRemedies: "ঘরোয়া উপায়",
    whenToSeeDoctor: "কখন ডাক্তার দেখাবেন",
    warnings: "মনে রাখুন",
  },
};

function normalizeMessageList(messages) {
  if (!Array.isArray(messages)) {
    return [];
  }

  return messages
    .filter((message) => typeof message?.content === "string" && message.content.trim())
    .map((message) => ({
      role: message.role === "user" ? "user" : "assistant",
      content: message.content.trim(),
      isEmergency: Boolean(message.isEmergency),
      analysis: message.analysis || null,
    }));
}

export function getSymptomSectionLabels(language = "en") {
  return symptomSectionLabels[language] || symptomSectionLabels.en;
}

export function formatSymptomAnalysisText(
  analysis,
  labels,
  disclaimerText,
  disclaimerTitle = "Disclaimer",
) {
  if (!analysis) {
    return disclaimerText || "";
  }

  const sections = [];

  if (analysis.urgencyExplanation) {
    sections.push(analysis.urgencyExplanation, "");
  }

  if (analysis.possibleCauses?.length > 0) {
    sections.push(`**${labels.possibleCauses}**`);
    analysis.possibleCauses.forEach((cause) => {
      sections.push(`- ${cause.condition}: ${cause.explanation}`);
    });
    sections.push("");
  }

  if (analysis.immediateAdvice?.length > 0) {
    sections.push(`**${labels.immediateAdvice}**`);
    analysis.immediateAdvice.forEach((advice) => {
      sections.push(`- ${advice}`);
    });
    sections.push("");
  }

  if (analysis.homeRemedies?.length > 0) {
    sections.push(`**${labels.homeRemedies}**`);
    analysis.homeRemedies.forEach((remedy) => {
      const caution = remedy.caution ? ` (${remedy.caution})` : "";
      sections.push(`- ${remedy.remedy}: ${remedy.instructions}${caution}`);
    });
    sections.push("");
  }

  if (analysis.whenToSeeDoctor?.length > 0) {
    sections.push(`**${labels.whenToSeeDoctor}**`);
    analysis.whenToSeeDoctor.forEach((sign) => {
      sections.push(`- ${sign}`);
    });
    sections.push("");
  }

  if (analysis.warningsForPatient?.length > 0) {
    sections.push(`**${labels.warnings}**`);
    analysis.warningsForPatient.forEach((warning) => {
      sections.push(`- ${warning}`);
    });
    sections.push("");
  }

  sections.push(`**${disclaimerTitle}**`, analysis.disclaimer || disclaimerText);

  return sections.join("\n").trim();
}

export function buildSymptomHistoryMessages(
  record,
  labels,
  disclaimerText,
  disclaimerTitle = "Disclaimer",
) {
  if (!record) {
    return [];
  }

  const storedMessages = normalizeMessageList(record.messages || record.data?.messages);

  if (storedMessages.length > 0) {
    return storedMessages;
  }

  const symptoms = record.data?.symptoms || record.symptoms || record.title || "";
  const analysis = record.data?.analysis || record.analysis || {};
  const assistantMessage =
    record.assistantMessage
    || record.data?.assistantMessage
    || formatSymptomAnalysisText(
      analysis,
      labels,
      disclaimerText,
      disclaimerTitle,
    );
  const isEmergency =
    Boolean(record.isEmergency)
    || record.data?.urgencyLevel === "emergency"
    || analysis.urgencyLevel === "emergency";

  return [
    {
      role: "user",
      content: symptoms,
      isEmergency: false,
      analysis: null,
    },
    {
      role: "assistant",
      content: assistantMessage,
      isEmergency,
      analysis,
    },
  ].filter((message) => typeof message.content === "string" && message.content.trim());
}
