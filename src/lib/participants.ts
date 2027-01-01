export const countParticipantNames = (names: string[]): number =>
  names.filter((name) => name.trim()).length;

// Keep the last count when names are removed, but always respect animal capacity.
export const reconcilePersons = (persons: number, names: string[], maxPersons: number): number =>
  Math.min(maxPersons, Math.max(1, Number.isInteger(persons) ? persons : 1, countParticipantNames(names)));

export const participantCapacityError = (names: string[], maxPersons: number): string | undefined =>
  countParticipantNames(names) > maxPersons
    ? `Jumlah nama melebihi kapasitas ${maxPersons} orang`
    : undefined;

export const validatePersons = (value: string, max: number, names: string[] = []): string | undefined => {
  const trimmed = value.trim();
  if (!trimmed) return "Jumlah peserta wajib diisi";
  const n = Number(trimmed);
  if (!Number.isInteger(n)) return "Jumlah peserta harus berupa angka bulat";
  if (n < 1) return "Jumlah peserta minimal 1 orang";
  if (n > max) return `Jumlah peserta maksimal ${max} orang`;
  const capacityError = participantCapacityError(names, max);
  if (capacityError) return capacityError;
  if (n < countParticipantNames(names)) return "Jumlah peserta tidak boleh kurang dari jumlah nama";
  return undefined;
};