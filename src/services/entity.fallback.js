export function fallbackEntityExtraction(text) {
  const lower = text.toLowerCase();

  // Department
  let department = null;
  if (lower.includes("dentist")) department = "dentist";
  if (lower.includes("cardio")) department = "cardiology";
  if (lower.includes("ortho")) department = "orthopedics";
  if (lower.includes("eye")) department = "ophthalmology";

  // Date
  let date_phrase = null;
  if (lower.includes("tomorrow")) date_phrase = "tomorrow";
  else if (lower.includes("today")) date_phrase = "today";
  else {
    const match = text.match(/next\s+\w+/i);
    if (match) date_phrase = match[0];
  }

  // Time (supports "10 am", "10am")
  const timeMatch = text.match(/\d{1,2}\s?(am|pm)/i);
  const time_phrase = timeMatch ? timeMatch[0] : null;

  const filled =
    [department, date_phrase, time_phrase].filter(Boolean).length;

  return {
    entities: {
      date_phrase,
      time_phrase,
      department
    },
    entities_confidence: Number((filled / 3).toFixed(2))
  };
}
