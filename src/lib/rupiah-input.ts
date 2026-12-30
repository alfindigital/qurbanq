const MAX_RUPIAH = 999_999_999_999;

/** Mengubah masukan Rupiah menjadi angka bulat, atau null jika formatnya tidak sah. */
export const parseRupiahInput = (text: string): number | null => {
  let value = text.trim();
  if (!value) return null;

  value = value.replace(/^rp\s*/i, "").replace(/\s/g, "");
  if (!value || value.includes("-")) return null;

  if (value.endsWith(",00")) value = value.slice(0, -3);
  if (value.includes(",")) return null;

  const isPlainDigits = /^\d+$/.test(value);
  const isGroupedDigits = /^\d{1,3}(?:\.\d{3})+$/.test(value);
  if (!isPlainDigits && !isGroupedDigits) return null;

  const amount = Number(value.replace(/\./g, ""));
  if (!Number.isSafeInteger(amount) || amount > MAX_RUPIAH) return null;

  return amount;
};

/** Membaca perubahan input; titik sementara diabaikan saat mengetik, tetapi tidak saat menempel. */
export const readRupiahChange = (text: string, inputType?: string): number | null =>
  inputType === "insertFromPaste"
    ? parseRupiahInput(text)
    : parseRupiahInput(text.replace(/\./g, ""));

/** Memformat angka Rupiah dengan pemisah ribuan id-ID. */
export const formatRupiahInput = (value: number): string =>
  new Intl.NumberFormat("id-ID").format(value);
