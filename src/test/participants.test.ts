import { describe, expect, it } from "vitest";
import { participantCapacityError, reconcilePersons, validatePersons } from "@/lib/participants";

const names = ["Ali", "Budi", "Citra", "Dani", "Eka", "Fajar", "Gita"];

describe("jumlah peserta", () => {
  it("mempertahankan 7 peserta tersimpan pada sapi, bukan kapasitas domba", () => {
    const persons = reconcilePersons(7, [], 7);
    expect(persons).toBe(7);
    expect(Math.ceil(18_750_000 / persons)).toBe(2_678_572);
  });
  it("menaikkan jumlah dari 1 ketika tujuh nama ditambahkan", () => {
    let persons = 1;
    for (let i = 1; i <= 7; i++) persons = reconcilePersons(persons, names.slice(0, i), 7);
    expect(persons).toBe(7);
    expect(Math.ceil(18_750_000 / persons)).toBe(2_678_572);
  });
  it("membetulkan jumlah tersimpan atau dibagikan yang kurang dari nama", () => {
    expect(reconcilePersons(1, names, 7)).toBe(7);
  });
  it("tidak menurunkan jumlah saat nama dihapus", () => {
    expect(reconcilePersons(7, names.slice(0, 2), 7)).toBe(7);
  });
  it("menolak jumlah kurang dari nama tanpa mengganti nilai sah", () => {
    expect(validatePersons("1", 7, names)).toBe("Jumlah peserta tidak boleh kurang dari jumlah nama");
    expect(validatePersons("7", 7, names)).toBeUndefined();
  });
  it("mengabaikan nama kosong", () => {
    expect(reconcilePersons(1, ["Ali", "", "  "], 7)).toBe(1);
  });
  it("membatasi kapasitas dan memberi pesan tanpa memutasi nama", () => {
    const original = [...names];
    expect(reconcilePersons(7, names, 1)).toBe(1);
    expect(participantCapacityError(names, 1)).toBe("Jumlah nama melebihi kapasitas 1 orang");
    expect(validatePersons("1", 1, names)).toBe("Jumlah nama melebihi kapasitas 1 orang");
    expect(names).toEqual(original);
  });
  it("menjaga bawaan satu peserta dan membatasi data tidak sah", () => {
    expect(reconcilePersons(1, [], 1)).toBe(1);
    expect(reconcilePersons(99, [], 7)).toBe(7);
    expect(reconcilePersons(-1, [], 7)).toBe(1);
    expect(validatePersons("", 7)).toBe("Jumlah peserta wajib diisi");
    expect(validatePersons("2.5", 7)).toBe("Jumlah peserta harus berupa angka bulat");
  });
});