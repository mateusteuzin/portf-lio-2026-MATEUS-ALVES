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
  assert.equal(cards.length, 15);
  for (const [id, action] of [["dobra", "Montar teclado"], ["lambe", "Criar cartaz"]]) {
    const card = cards.find((entry) => entry.includes('href="../' + id + '/"'));
    assert.ok(card?.includes(action), id);
    assert.ok(card.includes("../previas/" + id + "-mini.webp"));
    const phone = await readFile(new URL("previas/" + id + "-celular.webp", site));
    assert.equal(phone.readUInt16LE(26) & 0x3fff, 780);
    assert.equal(phone.readUInt16LE(28) & 0x3fff, 1620);
    assert.ok((await html(id + "/")).includes('src="site.js"'));
    for (const file of ["style.css", "site.js", id === "dobra" ? "three.min.js" : "gravuras.js"]) {
      await readFile(new URL(id + "/" + file, site));
    }
  }
  const corta = cards.find((card) => card.includes("<h3>CortaFlow</h3>"));
  assert.ok(corta);
  assert.ok(corta.includes('id="cortaflow"'));
  for (const fragment of ["", "#demonstracao", "#produto"]) {
    assert.ok(corta.includes('href="https://cortaflow.com.br/' + fragment + '"'));
  }
  assert.ok(corta.includes('href="#pedido-corta"'));
  assert.match(corta, /Ampliar CortaFlow em 4K e no celular/);
  assert.ok(corta.includes("../previas/corta-fluxo.webp"));
  assert.ok(corta.includes("../previas/corta-mini.webp"));
  assert.ok(!corta.includes("../previas/corta-celular.webp"));
  await readFile(new URL("previas/corta-fluxo-4k.webp", site));
  const cortaPhone = await readFile(new URL("previas/corta-celular.webp", site));
  assert.equal(cortaPhone.readUInt16LE(26) & 0x3fff, 780);
  assert.equal(cortaPhone.readUInt16LE(28) & 0x3fff, 1620);
  const veloce = cards.find((card) => card.includes('href="https://veloce-motors-pi.vercel.app/"'));
  assert.ok(veloce);
  assert.match(veloce, /Visitar site/);
  assert.ok(veloce.includes('href="#pedido-veloce"'));
  assert.ok(veloce.includes("../previas/veloce.webp"));
  assert.ok(veloce.includes("../previas/veloce-mini.webp"));
  assert.ok(!veloce.includes("../previas/veloce-celular.webp"));
  const velocePhone = await readFile(new URL("previas/veloce-celular.webp", site));
  assert.equal(velocePhone.readUInt16LE(26) & 0x3fff, 780);
  assert.equal(velocePhone.readUInt16LE(28) & 0x3fff, 1620);
  const noctrl = cards.find((card) => card.includes('href="https://noctrl-streetwear.vercel.app/"'));
  assert.ok(noctrl);
  assert.match(noctrl, /Testar loja/);
  assert.ok(noctrl.includes('href="#pedido-noctrl"'));
  assert.ok(noctrl.includes("../previas/noctrl.webp"));
  assert.ok(noctrl.includes("../previas/noctrl-mini.webp"));
  assert.ok(!noctrl.includes("../previas/noctrl-celular.webp"));
  const noctrlPhone = await readFile(new URL("previas/noctrl-celular.webp", site));
  assert.equal(noctrlPhone.readUInt16LE(26) & 0x3fff, 780);
  assert.equal(noctrlPhone.readUInt16LE(28) & 0x3fff, 1620);
  for (const id of ["caio-reis", "brumelia"]) {
    const card = cards.find((entry) => entry.includes('href="../' + id + '/"'));
    assert.ok(card);
    assert.match(card, /Demonstração/);
    assert.ok(card.includes("../previas/" + id + "-mini.webp"));
    assert.ok(card.includes('href="#pedido-' + id + '"'));
    for (const variant of ["", "-mini", "-celular", "-4k"]) {
      await readFile(new URL("previas/" + id + variant + ".webp", site));
    }
    assert.ok((await html(id + "/")).includes('src="site.js'));
  }
  for (const card of cards) {
    assert.match(card, /href="#pedido-/);
    assert.match(card, /src="\.\.\/previas\//);
    assert.doesNotMatch(card, /-4k.webp/);
  }
  assert.ok(page.includes("https://passo-firme-ten.vercel.app/"));
  const melanina = cards.find((card) => card.includes("La Melanina"));
  assert.ok(melanina);
  assert.match(melanina, /Ampliar La Melanina em 4K e no celular/);
  assert.ok(melanina.includes("../previas/melanina-mayara.webp"));
  assert.ok(melanina.includes("../previas/melanina-mini.webp"));
  assert.ok(!melanina.includes("../previas/melanina.webp"));
  await readFile(new URL("previas/melanina-mayara-4k.webp", site));
  const phone = await readFile(new URL("previas/melanina-celular.webp", site));
  assert.equal(phone.readUInt16LE(26) & 0x3fff, 780);
  assert.equal(phone.readUInt16LE(28) & 0x3fff, 1620);
  const kauanne = cards.find((card) => card.includes("Kauanne Pontes"));
  assert.ok(kauanne);
  assert.match(kauanne, /Ampliar Kauanne Pontes em 4K e no celular/);
  assert.ok(kauanne.includes("../previas/kauanne-duplex.webp"));
  assert.ok(!kauanne.includes("../previas/kauanne.webp"));
  await readFile(new URL("previas/kauanne-duplex-4k.webp", site));
  assert.ok(kauanne.includes("../previas/kauanne-mini.webp"));
  assert.ok(!kauanne.includes("../previas/kauanne-celular.webp"));
  const mobile = await readFile(new URL("previas/kauanne-celular.webp", site));
  assert.ok(mobile.length < 125000);
  assert.equal(mobile.readUInt16LE(26) & 0x3fff, 780);
  assert.equal(mobile.readUInt16LE(28) & 0x3fff, 1620);
  const villa = cards.find((card) => card.includes("Açaí do Villa"));
  assert.ok(villa);
  assert.match(villa, /Ver Açaí do Villa no celular/);
  for (const name of ["capa", "lista", "copos", "mais", "montar"]) {
    const path = "previas/villa-" + name + ".webp";
    const data = await readFile(new URL(path, site));
    assert.ok(data.length < 125000);
    if (["capa", "lista"].includes(name)) assert.ok(villa.includes(path));
    else assert.ok(!villa.includes(path));
  }
  assert.ok(villa.includes('href="https://acaidovilla.online/"'));
  assert.match(villa, /Pedidos online e gestão/);
  assert.match(villa, /estoque, as vendas e o caixa/);
  assert.doesNotMatch(villa, /Demonstração|Testar demo|\.\.\/acai\//);
  for (const content of [page, await html("")]) {
    assert.match(content, /Lojas e cardápios online/);
    assert.match(content, /lanchonetes, hamburguerias e açaiterias/);
  }
});
test("4K images are 3840 by 2160 and have lightweight companions", async () => {
  const previews = new URL("previas/", site);
  const list = await readdir(previews);
  const photos = list.filter((s) => s.endsWith("-4k.webp"));
  assert.equal(photos.length, 16);
  for (const photo of photos) {
    const image = await readFile(new URL(photo, previews));
    assert.equal(image.toString("ascii", 12, 16), "VP8 ");
    assert.equal(image.readUInt16LE(26) & 0x3fff, 3840, photo);
    assert.equal(image.readUInt16LE(28) & 0x3fff, 2160, photo);
    assert.ok(list.includes(photo.replace("-4k", "")));
  }
});
test("old menu link leads to the official store", async () => {
  const menu = await html("acai/");
  assert.ok(menu.includes('content="0;url=https://acaidovilla.online/"'));
  assert.ok(menu.includes('href="https://acaidovilla.online/"'));
  assert.ok(!menu.includes("demonstração"));
});
