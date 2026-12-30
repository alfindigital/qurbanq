import { describe, expect, it } from "vitest";
import { formatRupiahInput, parseRupiahInput, readRupiahChange } from "@/lib/rupiah-input";

describe("parseRupiahInput", () => {
  it.each([
    ["500000", 500000],
    ["500.000", 500000],
    ["Rp 1.000.000,00", 1000000],
  ])("mengurai %s menjadi %i", (input, expected) => {
    expect(parseRupiahInput(input)).toBe(expected);
  });

  it.each(["-5", "12,5", "1.23", "abc"])("menolak %s", (input) => {
    expect(parseRupiahInput(input)).toBeNull();
  });
});

describe("readRupiahChange", () => {
  it("mengabaikan titik sementara saat mengetik atau backspace", () => {
    expect(readRupiahChange("5.0000", "insertText")).toBe(50000);
    expect(readRupiahChange("5.00", "deleteContentBackward")).toBe(500);
  });

  it("menolak format ribuan salah saat ditempel", () => {
    expect(readRupiahChange("1.23", "insertFromPaste")).toBeNull();
  });
});

describe("formatRupiahInput", () => {
  it("memakai titik ribuan id-ID", () => {
    expect(formatRupiahInput(1000000)).toBe("1.000.000");
  });
});
