import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { afterEach, describe, expect, it } from "vitest";
import Index from "@/pages/Index";
import { buildShareUrl } from "@/lib/share-state";

afterEach(() => {
  localStorage.clear();
  window.history.replaceState(null, "", "/");
});

describe("tautan berbagi di Beranda", () => {
  it("memakai kapasitas hewan dari tautan, bukan hewan yang tersimpan", async () => {
    localStorage.setItem(
      "qurbanku-kalkulator",
      JSON.stringify({ type: "domba", animal: "domba-bronze", persons: 1, participants: [] }),
    );
    const url = new URL(buildShareUrl({ type: "sapi", animal: "sapi-a", persons: 7, participants: [] }));
    window.history.replaceState(null, "", `/${url.search}${url.hash}`);
    render(
      <HelmetProvider>
        <MemoryRouter>
          <Index />
        </MemoryRouter>
      </HelmetProvider>,
    );
    const input = (await screen.findByLabelText("Jumlah peserta")) as HTMLInputElement;
    expect(input.value).toBe("7");
  });

  it("tautan tanpa nama mempertahankan nama tersimpan", async () => {
    localStorage.setItem(
      "qurbanku-kalkulator",
      JSON.stringify({ type: "sapi", animal: "sapi-a", persons: 7, participants: ["Ali", "Budi"] }),
    );
    const url = new URL(buildShareUrl({ type: "sapi", animal: "sapi-a", persons: 5, participants: [] }));
    window.history.replaceState(null, "", `/${url.search}${url.hash}`);
    render(
      <HelmetProvider>
        <MemoryRouter>
          <Index />
        </MemoryRouter>
      </HelmetProvider>,
    );
    expect(await screen.findByText("Budi")).toBeTruthy();
    expect(JSON.parse(localStorage.getItem("qurbanku-kalkulator") ?? "{}").participants).toEqual(["Ali", "Budi"]);
  });
});
