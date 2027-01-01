import { describe, expect, it } from "vitest";
import { buildReminderIcs, googleCalendarUrl } from "@/lib/calendar";

const target = new Date(2027, 4, 17);
const reminders = [
  { id: "30d", label: "30 hari sebelum", daysBefore: 30, enabled: true },
  { id: "1d", label: "1 hari sebelum", daysBefore: 1, enabled: true },
  { id: "7d", label: "7 hari sebelum", daysBefore: 7, enabled: false },
];

describe("kalender pengingat qurban", () => {
  it("memakai tanggal lokal H-30 dan H-1 dengan akhir acara hari berikutnya", () => {
    const ics = buildReminderIcs(reminders, target, 1448);
    expect(ics).toContain("DTSTART;VALUE=DATE:20270417\r\nDTEND;VALUE=DATE:20270418");
    expect(ics).toContain("DTSTART;VALUE=DATE:20270516\r\nDTEND;VALUE=DATE:20270517");
  });

  it("hanya menyertakan pengingat aktif", () => {
    const ics = buildReminderIcs(reminders, target, 1448);
    expect(ics.match(/BEGIN:VEVENT/g)).toHaveLength(2);
    expect(ics).not.toContain("UID:7d-");
    expect(buildReminderIcs([], target, 1448)).not.toContain("BEGIN:VEVENT");
  });

  it("memakai CRLF, UID tetap, DTSTAMP dan alarm pukul 08.00", () => {
    const ics = buildReminderIcs(reminders, target, 1448);
    expect(ics.replace(/\r\n/g, "")).not.toMatch(/[\r\n]/);
    expect(ics.endsWith("END:VCALENDAR\r\n")).toBe(true);
    expect(ics).toContain("UID:30d-1448@qurban.alfindigital.com");
    expect(ics).toContain("DTSTAMP:20270517T000000Z");
    expect(ics.match(/TRIGGER:PT8H/g)).toHaveLength(2);
    expect(buildReminderIcs(reminders, target, 1448)).toBe(ics);
  });

  it("membuat tautan Google Calendar dengan rentang acara seharian", () => {
    const url = new URL(googleCalendarUrl(reminders[0], target, 1448));
    expect(url.origin + url.pathname).toBe("https://calendar.google.com/calendar/render");
    expect(url.searchParams.get("action")).toBe("TEMPLATE");
    expect(url.searchParams.get("dates")).toBe("20270417/20270418");
    expect(url.searchParams.get("text")).toContain("1448 H — 30 hari sebelum");
  });
});