export function normalizeListValue(value) {
  return typeof value === "string" ? value.trim().toLowerCase() : "";
}

export function dedupeListValues(values) {
  if (!Array.isArray(values)) {
    return [];
  }

  const seenValues = new Set();

  return values.reduce((uniqueValues, value) => {
    if (typeof value !== "string") {
      return uniqueValues;
    }

    const trimmedValue = value.trim();
    const normalizedValue = normalizeListValue(trimmedValue);

    if (!trimmedValue || seenValues.has(normalizedValue)) {
      return uniqueValues;
    }

    seenValues.add(normalizedValue);
    uniqueValues.push(trimmedValue);
    return uniqueValues;
  }, []);
}

export function parseListInput(value) {
  return dedupeListValues(String(value || "").split(","));
}

export function formatListInput(values) {
  return dedupeListValues(values).join(", ");
}

export function hasListValue(values, candidate) {
  const normalizedCandidate = normalizeListValue(candidate);

  return values.some(
    (value) => normalizeListValue(value) === normalizedCandidate,
  );
}
