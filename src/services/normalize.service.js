import * as chrono from "chrono-node";
import dayjs from "dayjs";
import utc from "dayjs/plugin/utc.js";
import timezone from "dayjs/plugin/timezone.js";

dayjs.extend(utc);
dayjs.extend(timezone);

export function normalize(datePhrase, timePhrase) {
  if (!datePhrase || !timePhrase) return null;

  const parsed = chrono.parseDate(
    `${datePhrase} ${timePhrase}`,
    new Date(),
    { timezone: "Asia/Kolkata" }
  );

  if (!parsed) return null;

  const d = dayjs(parsed).tz("Asia/Kolkata");

  return {
    date: d.format("YYYY-MM-DD"),
    time: d.format("HH:mm"),
    tz: "Asia/Kolkata"
  };
}
