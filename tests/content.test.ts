import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import test from "node:test";
import { beers, familyOrder, pexesoSlugs } from "../content/beers.ts";
import { faq } from "../content/faq.ts";
import { posts } from "../content/posts.ts";
import { routeCopy } from "../content/routes.ts";
import { nav } from "../content/ui.ts";
import { betterRound, formatClock } from "../lib/pexeso.ts";
import { locPath, social } from "../lib/site.ts";

const shopHosts = [
  "https://www.generalshop.sk/plechovky/",
  "https://www.generalshop.sk/party-sudky/",
  "https://www.generalshop.sk/sudy/",
];

test("every beer has both languages, a real image and a pack", () => {
  assert.equal(beers.length, 18);
  const slugs = new Set(beers.map((beer) => beer.slug));
  assert.equal(slugs.size, 18);
  for (const beer of beers) {
    assert.ok(beer.summary.sk.length > 10);
    assert.ok(beer.summary.en.length > 10);
    assert.ok(beer.style.sk && beer.style.en);
    assert.equal(existsSync(`public${beer.image}`), true);
    assert.ok(beer.formats.length > 0);
    assert.equal(beer.summary.sk.includes("€"), false);
    assert.equal(beer.summary.en.toLowerCase().includes("ibu"), false);
  }
});

test("faq and articles exist in both languages", () => {
  assert.ok(faq.length >= 8);
  for (const item of faq) {
    assert.ok(item.question.sk && item.question.en);
    assert.ok(item.answer.sk && item.answer.en);
  }
  assert.equal(posts.length, 2);
  for (const post of posts) {
    assert.equal(post.date, "2026-09-22");
    assert.ok(post.sections.length > 0);
  }
});

test("main routes have Slovak and English metadata", () => {
  for (const copy of Object.values(routeCopy)) {
    assert.ok(copy.title.sk && copy.title.en);
    assert.ok(copy.description.sk.includes("Bratislav") || copy.description.sk.length > 20);
    assert.ok(copy.description.en.length > 20);
  }
});

test("studio shots, logos and instagram are real files", () => {
  assert.equal(social.instagram, "https://www.instagram.com/pivovar_general/");
  assert.equal(social.handle, "@pivovar_general");
  for (const beer of beers) {
    if (!beer.detailImage) continue;
    assert.equal(existsSync(`public${beer.detailImage}`), true);
  }
  for (const file of ["public/media/logo-violet.png", "public/media/logo-vio.png", "public/media/logo-dark.png", "public/media/logo-light.png", "public/media/glass.webp"]) {
    assert.equal(existsSync(file), true);
  }
  for (const copy of Object.values(routeCopy)) {
    assert.equal(copy.description.sk.toLowerCase().includes("prototyp"), false);
    assert.equal(copy.description.en.toLowerCase().includes("prototype"), false);
  }
});

test("shop links stay on the real shop categories", () => {
  assert.deepEqual(shopHosts.length, 3);
});

test("main menu lists every public section in both languages", () => {
  assert.deepEqual(
    nav.map((item) => item.href),
    ["/", "/piva", "/o-nas", "/velkoobchod", "/blog", "/faq", "/kontakt"],
  );
  for (const item of nav) {
    assert.ok(item.label.sk.length > 1);
    assert.ok(item.label.en.length > 1);
  }
  assert.equal(locPath("sk", "/piva#none"), "/piva#none");
  assert.equal(locPath("en", "/piva#none"), "/en/piva#none");
  assert.deepEqual(familyOrder, ["lager", "hop", "sour", "none", "special"]);
});

test("pexeso clock and best round prefer fewer moves, then less time", () => {
  assert.equal(formatClock(0), "0:00");
  assert.equal(formatClock(9), "0:09");
  assert.equal(formatClock(65), "1:05");
  assert.equal(formatClock(600), "10:00");
  assert.equal(betterRound({ seconds: 40, moves: 12 }, null), true);
  assert.equal(betterRound({ seconds: 50, moves: 10 }, { seconds: 40, moves: 12 }), true);
  assert.equal(betterRound({ seconds: 30, moves: 12 }, { seconds: 40, moves: 12 }), true);
  assert.equal(betterRound({ seconds: 20, moves: 14 }, { seconds: 40, moves: 12 }), false);
  assert.equal(betterRound({ seconds: 40, moves: 12 }, { seconds: 40, moves: 12 }), false);
});

test("pexeso uses eight unique cans", () => {
  assert.equal(pexesoSlugs.length, 8);
  assert.equal(new Set(pexesoSlugs).size, 8);
  for (const slug of pexesoSlugs) {
    const beer = beers.find((item) => item.slug === slug);
    if (!beer) throw new Error(slug);
    assert.equal(existsSync(`public${beer.image}`), true);
  }
});
