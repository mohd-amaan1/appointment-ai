export function validate(entities, normalized) {
  if (!entities.department)
    return "Missing department";

  if (!entities.date_phrase || !entities.time_phrase)
    return "Ambiguous date or time";

  if (!normalized)
    return "Unable to normalize date/time";

  return null;
}
