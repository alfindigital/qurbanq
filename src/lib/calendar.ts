import type { ReminderSetting } from "./notifications";

const localDate = (date: Date): string =>
  `${date.getFullYear()}${String(date.getMonth() + 1).padStart(2, "0")}${String(date.getDate()).padStart(2, "0")}`;

const reminderDates = (reminder: ReminderSetting, target: Date) => {
  const start = new Date(target.getFullYear(), target.getMonth(), target.getDate() - reminder.daysBefore);
  const end = new Date(start.getFullYear(), start.getMonth(), start.getDate() + 1);
  return { start: localDate(start), end: localDate(end) };
};

const title = (reminder: ReminderSetting, hijriYear: number) =>
  `Pengingat Qurban ${hijriYear} H — ${reminder.label}`;
const description = "Pastikan persiapan qurban sudah siap. Tanggal Idul Adha masih perkiraan.";
const escapeText = (text: string) => text.replace(/\\/g, "\\\\").replace(/\r\n|\r|\n/g, "\\n").replace(/;/g, "\\;").replace(/,/g, "\\,");

// iCalendar limits physical lines to 75 UTF-8 octets, including continuation spaces.
const foldLine = (line: string): string => {
  const encoder = new TextEncoder();
  let result = "";
  let size = 0;
  for (const char of line) {
    const bytes = encoder.encode(char).length;
    if (size + bytes > 75) {
      result += "\r\n ";
      size = 1;
    }
    result += char;
    size += bytes;
  }
  return result;
};

export const buildReminderIcs = (reminders: readonly ReminderSetting[], target: Date, hijriYear: number): string => {
  const lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Qurbanku//Pengingat Qurban//ID", "CALSCALE:GREGORIAN", "METHOD:PUBLISH"];
  for (const reminder of reminders.filter((r) => r.enabled)) {
    const { start, end } = reminderDates(reminder, target);
    lines.push(
      "BEGIN:VEVENT",
      `UID:${encodeURIComponent(reminder.id)}-${hijriYear}@qurban.alfindigital.com`,
      `DTSTAMP:${localDate(target)}T000000Z`,
      `DTSTART;VALUE=DATE:${start}`,
      `DTEND;VALUE=DATE:${end}`,
      `SUMMARY:${escapeText(title(reminder, hijriYear))}`,
      `DESCRIPTION:${escapeText(description)}`,
      "BEGIN:VALARM", "ACTION:DISPLAY", "TRIGGER:PT8H",
      `DESCRIPTION:${escapeText(title(reminder, hijriYear))}`,
      "END:VALARM", "END:VEVENT",
    );
  }
  lines.push("END:VCALENDAR");
  return lines.map(foldLine).join("\r\n") + "\r\n";
};

export const googleCalendarUrl = (reminder: ReminderSetting, target: Date, hijriYear: number): string => {
  const { start, end } = reminderDates(reminder, target);
  const params = new URLSearchParams({ action: "TEMPLATE", text: title(reminder, hijriYear), dates: `${start}/${end}`, details: description });
  return `https://calendar.google.com/calendar/render?${params}`;
};