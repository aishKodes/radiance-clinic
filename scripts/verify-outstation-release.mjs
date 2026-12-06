import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { load } from "cheerio";
import ts from "typescript";

const canonical = "https://www.radianceclinics.com";
const educationPath = "/knowledge/recurring-dry-itchy-inflamed-skin";

async function getGuides() {
  const source = await readFile(new URL("../src/data/outstation-guides.ts", import.meta.url), "utf8");
  const code = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ES2022, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  return import(`data:text/javascript;base64,${Buffer.from(code).toString("base64")}`);
}

async function request(base, path) {
  for (let attempt = 1; ; attempt += 1) {
    try {
      const response = await fetch(new URL(path, base), { redirect: "manual", signal: AbortSignal.timeout(15000) });
      if (response.status >= 500 && attempt < 3) {
        await response.body?.cancel();
        continue;
      }
      return response;
    } catch (error) {
      if (attempt >= 3) throw error;
    }
  }
}

async function page(base, path) {
  const response = await request(base, path);
  assert.equal(response.status, 200, `${path}: status`);
  const $ = load(await response.text());
  assert.equal($('link[rel="canonical"]').attr("href"), `${canonical}${path}`, `${path}: canonical`);
  assert.equal($("main h1").length, 1, `${path}: main heading`);
  assert.doesNotMatch(`${$('meta[name="robots"]').attr("content") || ""} ${response.headers.get("x-robots-tag") || ""}`, /\b(?:noindex|none)\b/i, `${path}: robots`);
  const schema = $('script[type="application/ld+json"]').toArray().map((item) => JSON.parse($(item).text()));
  return { $, schema };
}

export async function verifyOutstationRelease(base) {
  const [{ outstationGuides, outstationGuidePath }, sitemapResponse] = await Promise.all([
    getGuides(),
    request(base, "/sitemap.xml"),
  ]);
  assert.equal(sitemapResponse.status, 200, "sitemap response");
  const sitemap = load(await sitemapResponse.text(), { xml: true });
  const sitemapEntries = sitemap("loc").toArray().map((item) => sitemap(item).text());
  const sitemapSet = new Set(sitemapEntries);
  assert.equal(sitemapEntries.length, sitemapSet.size, "duplicate sitemap entry");
  assert.ok(outstationGuides.length >= 20, "all published town guides remain in the directory");
  for (const field of ["slug", "title", "description", "travel", "returnPlan"]) {
    assert.equal(new Set(outstationGuides.map((guide) => guide[field])).size, outstationGuides.length, `unique town ${field}`);
  }

  const directory = await page(base, "/locations");
  const directoryLinks = directory.schema.find((item) => item["@type"] === "CollectionPage")?.mainEntity?.itemListElement;
  assert.ok(Array.isArray(directoryLinks), "town directory has CollectionPage with ItemList");
  const listed = new Set(directoryLinks.map((item) => item.url));
  const usedLinks = new Set();
  for (const guide of outstationGuides) {
    const path = outstationGuidePath(guide.slug);
    assert.ok(sitemapSet.has(`${canonical}${path}`), `${path}: missing from sitemap`);
    assert.ok(listed.has(`${canonical}${path}`), `${path}: missing from directory schema`);
    assert.equal(directory.$(`#nearby-towns a[href="${path}"]`).length, 1, `${path}: missing or duplicated directory link`);
    const { $, schema } = await page(base, path);
    const address = $("main address").text();
    const webPage = schema.find((item) => item["@type"] === "WebPage");
    const clinics = schema.filter((item) => item["@type"] === "MedicalClinic");
    assert.equal($("main h1").text(), guide.title, `${path}: town heading`);
    assert.equal($('meta[name="description"]').attr("content"), guide.description, `${path}: town description`);
    assert.ok($("main").text().includes(guide.travel), `${path}: unique route text`);
    assert.match(address, /Nayapalli, Bhubaneswar, Odisha 751015/, `${path}: actual clinic address`);
    assert.equal(clinics.length, 1, `${path}: should describe just the existing clinic`);
    assert.equal(webPage?.about?.["@id"], `${canonical}/#clinic`, `${path}: clinic entity`);
    assert.equal(webPage?.mentions?.name, guide.town, `${path}: visitor origin town`);
    assert.equal(webPage?.isPartOf?.["@id"], `${canonical}/locations#webpage`, `${path}: parent collection`);
    assert.ok($("main a").toArray().some((link) => $(link).attr("href") === guide.source.href), `${path}: route source link`);
    const directions = new URL($("main a[href^='https://www.google.com/maps/dir/']").attr("href"));
    assert.ok(directions.searchParams.get("origin")?.startsWith(`${guide.town}, ${guide.district}`), `${path}: map origin`);
    assert.ok(directions.searchParams.get("destination")?.includes(address), `${path}: map destination`);
    assert.match(new URL($("main a[href^='https://wa.me/919238321888']").attr("href")).searchParams.get("text"), new RegExp(guide.town), `${path}: contextual WhatsApp`);
    assert.equal($("main a[href='tel:+919238321888']").length, 1, `${path}: primary clinic number`);
    assert.equal($("main a[href='tel:+919238122550']").length, 1, `${path}: alternate clinic number`);
    assert.ok($("main button").text().includes("Book Hair & Scalp Assessment"), `${path}: booking button`);
    for (const element of $("main a[href^='/']").toArray()) {
      usedLinks.add(new URL($(element).attr("href"), canonical).pathname);
    }
  }
  for (const path of usedLinks) {
    assert.ok(sitemapSet.has(`${canonical}${path}`) || path === "/", `${path}: town link does not point to a canonical sitemap URL`);
  }
  assert.equal((await request(base, "/locations/not-a-published-town")).status, 404, "unknown town should not resolve to an indexable page");

  const education = await page(base, educationPath);
  const article = education.schema.find((item) => item["@type"] === "Article");
  const webPage = education.schema.find((item) => item["@type"] === "MedicalWebPage");
  assert.ok(sitemapSet.has(`${canonical}${educationPath}`), "skin article sitemap entry");
  assert.equal(article?.author?.["@id"], `${canonical}/editorial-policy#editorial-team`, "editorial authorship must not be attributed to the reviewer");
  assert.equal(webPage?.reviewedBy?.["@id"], `${canonical}/about#person`, "medical reviewer entity");
  assert.ok(article?.datePublished && article.dateModified, "article dates");
  assert.match(education.$("main").text(), /Medically reviewed by Dr\. Satyarth Prakash/);
  assert.doesNotMatch(education.$("main aside").text(), /Last reviewed/, "do not invent a review date");
  assert.ok(education.$("main a[href='/skin-clinic-bhubaneswar']").length, "article links to the clinic service");
  for (const [path, href] of [
    ["/hair-transplant-bhubaneswar", "/locations#nearby-towns"],
    ["/contact", "/locations#nearby-towns"],
    ["/skin-clinic-bhubaneswar", educationPath],
    ["/doctor-answers/damaged-skin-barrier-or-dry-skin", educationPath],
    ["/knowledge", educationPath],
  ]) {
    const { $ } = await page(base, path);
    assert.ok($(`main a[href="${href}"]`).length, `${path}: missing discovery link to ${href}`);
  }
  console.log(`Outstation release passed: ${outstationGuides.length} town guides, ${usedLinks.size} unique internal destinations, the doctor-reviewed skin guide, and discovery links (${sitemapSet.size} sitemap URLs).`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  await verifyOutstationRelease(process.env.SEO_REGRESSION_BASE_URL || canonical);
}
