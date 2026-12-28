import { expect, test } from "@playwright/test";

// Hanya untuk hasil build lokal di playwright.ci.config.ts, dengan profil tes terisolasi.
test.beforeEach(async ({ page, baseURL }) => {
  test.skip(baseURL !== "http://127.0.0.1:4173", "Memerlukan vite preview lokal");
  await page.goto("/robots.txt");
  await page.evaluate(async () => {
    await navigator.serviceWorker.register("/sw.js");
    await navigator.serviceWorker.ready;
  });
  await page.waitForFunction(() => !!navigator.serviceWorker.controller);
});

for (const path of ["/", "/index.html", "/kalkulator"]) {
  test(`online: ${path} tetap terbuka jika halaman tersimpan merujuk berkas lama`, async ({ page }) => {
    const replaced = await page.evaluate(async () => {
      let count = 0;
      for (const name of await caches.keys()) {
        const cache = await caches.open(name);
        for (const request of await cache.keys()) {
          if (new URL(request.url).pathname === "/index.html") {
            await cache.put(request, new Response('<script src="/assets/versi-lama.js"></script>', {
              headers: { "Content-Type": "text/html" },
            }));
            count++;
          }
        }
      }
      return count;
    });
    expect(replaced).toBeGreaterThan(0);
    await page.setViewportSize({ width: path === "/kalkulator" ? 390 : 1366, height: 844 });
    await page.goto(path);
    if (path !== "/kalkulator") {
      await page.getByRole("link", { name: "Kalkulator qurban", exact: true }).click({ timeout: 8000 });
    }
    const sapi = page.getByRole("button", { name: /Sapi/i, pressed: false }).first();
    await sapi.click({ timeout: 8000 });
    await expect(page.getByRole("button", { name: /Sapi/i, pressed: true })).toBeVisible();
  });
}

test("offline: kalkulator bisa dibuka langsung setelah pemasangan", async ({ page, context }) => {
  await context.setOffline(true);
  await page.goto("/kalkulator");
  await expect(page.getByText("Sapi", { exact: true }).first()).toBeVisible();
});

for (const path of ["/api/test", "/~oauth/test"]) {
  test(`offline: ${path} tidak menerima halaman aplikasi`, async ({ context, page }) => {
    await context.setOffline(true);
    await expect(page.goto(path)).rejects.toThrow(/net::ERR_/);
  });
}
