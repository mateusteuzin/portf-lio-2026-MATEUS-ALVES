import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import { execFileSync } from "node:child_process";
import { test } from "node:test";

const base = "/portf-lio-2026-MATEUS-ALVES";
execFileSync(process.execPath, ["./node_modules/vinext/dist/cli.js", "build"], {
  env: { ...process.env, GITHUB_PAGES: "true", NEXT_PUBLIC_BASE_PATH: base },
  stdio: "inherit",
});
const site = new URL("../dist/client/", import.meta.url);
const html = (p) => readFile(new URL(p + "index.html", site), "utf8");

test("bio points to the portfolio, services and prefilled WhatsApp", async () => {
  const page = await html("");
  for (const link of [
    "./portfolio/",
    "#agendamentos",
    "#lojas",
    "#landing-page",
    "#institucional",
    "#sistemas",
    "#ideia",
  ])
    assert.ok(page.includes('href="' + link + '"'), link);
  assert.ok(page.includes("https://wa.me/5588999592580?text="));
  assert.ok(page.includes(base + "/inter.woff2"));
  assert.ok(page.includes("mateus-profissional-v2.webp"));
});
test("gallery has a preview and a quote link for every entry", async () => {
  const page = await html("portfolio/");
  const cards = page.match(/<article[^>]*>[\s\S]*?<\/article>/g) ?? [];
  assert.equal(cards.length, 9);
  for (const card of cards) {
    assert.match(card, /href="#pedido-/);
    assert.match(card, /src="\.\.\/previas\//);
    assert.doesNotMatch(card, /-4k.webp/);
  }
  assert.ok(page.includes("https://passo-firme-ten.vercel.app/"));
  assert.ok(page.includes("../acai/"));
});
test("4K images are 3840 by 2160 and have lightweight companions", async () => {
  const previews = new URL("previas/", site);
  const list = await readdir(previews);
  const photos = list.filter((s) => s.endsWith("-4k.webp"));
  assert.equal(photos.length, 10);
  for (const photo of photos) {
    const image = await readFile(new URL(photo, previews));
    assert.equal(image.toString("ascii", 12, 16), "VP8 ");
    assert.equal(image.readUInt16LE(26) & 0x3fff, 3840, photo);
    assert.equal(image.readUInt16LE(28) & 0x3fff, 2160, photo);
    assert.ok(list.includes(photo.replace("-4k", "")));
  }
});
test("menu is a simulation linked to Mateus, without merchant checkout", async () => {
  const menu = await html("acai/");
  assert.ok(menu.includes("Cardápio de demonstração"));
  assert.ok(menu.includes("../#pedido-acai"));
  assert.ok(!menu.includes("wa.me"));
});
