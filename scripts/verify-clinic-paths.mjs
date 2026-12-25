import assert from "node:assert/strict";
import { load } from "cheerio";

export async function verifyClinicPaths(base) {
  const botox = "/botox-treatment-bhubaneswar";
  const hair = "/hair-loss-clinic-bhubaneswar";
  const planner = "/locations#plan-visit";
  const odisha = "/hair-loss-treatment-odisha";
  const paths = new Map([
    ["/", [botox, hair, planner, odisha]],
    [odisha, [hair, "#plan-visit", "/female-hair-loss-treatment-bhubaneswar"]],
    ["/contact", [planner]],
    [
      "/treatments",
      [
        odisha,
        botox,
        "/dermal-fillers-bhubaneswar",
        "/tattoo-removal-bhubaneswar",
        "/wart-removal-bhubaneswar",
      ],
    ],
    ["/concerns/aging-aesthetics/forehead-lines", [botox]],
    ["/doctor-answers/why-scalp-visible-under-bright-light", [hair]],
    ["/doctor-answers/why-hairline-receding-one-side", [hair]],
    [
      "/treatments/aesthetic-dermatology/injectable-aesthetics",
      [botox, "/dermal-fillers-bhubaneswar"],
    ],
    [
      hair,
      [
        odisha,
        "/concerns/hair-loss-scalp/hair-loss",
        "/concerns/hair-loss-scalp/hair-thinning",
        planner,
      ],
    ],
    [botox, ["#botox-cost", "#botox-safety", planner]],
    ["/locations", [botox, hair, odisha]],
  ]);
  for (const [path, targets] of paths) {
    const response = await fetch(base + path, { redirect: "manual" });
    assert.equal(response.status, 200, path);
    const $ = load(await response.text());
    for (const href of targets) {
      assert.ok(
        $(`main a[href="${href}"]`).length,
        `${path} needs a contextual link to ${href}`,
      );
      if (href.startsWith("#")) assert.equal($(href).length, 1);
    }
    if (path === "/contact") {
      assert.match($("main").text(), /Closed on Saturday/);
      const clinic = $("script[type='application/ld+json']")
        .toArray()
        .map((el) => JSON.parse($(el).text()))
        .find((node) => node["@type"] === "MedicalClinic");
      const hours = clinic.openingHoursSpecification;
      assert.deepEqual(
        hours.map((slot) => [slot.opens, slot.closes]),
        [
          ["11:00", "14:00"],
          ["17:00", "20:00"],
        ],
      );
      for (const slot of hours) {
        assert.equal(slot.dayOfWeek.length, 6);
        assert.ok(!slot.dayOfWeek.some((day) => day.endsWith("Saturday")));
      }
    }
    if (path === "/treatments") {
      for (const id of [
        "hair-treatments",
        "skin-laser-treatments",
        "rejuvenation",
        "aesthetic-gynaecology",
        "permanent-makeup",
      ]) {
        assert.equal($("main #" + id).length, 1);
        assert.equal($('main a[href="#' + id + '"]').length, 1);
      }
    }
    if (path === botox)
      assert.match($("#botox-safety").text(), /Seek emergency medical care/);
    if (path === botox || path === "/locations" || path === odisha) {
      const area =
        path === botox ? "main section:first-of-type" : "#plan-visit";
      const href = $(`${area} a[href^="https://wa.me/919238321888?"]`)
        .first()
        .attr("href");
      assert.ok(href, `Missing clinic WhatsApp on ${path}`);
      const draft = new URL(href).searchParams.get("text");
      assert.match(draft, /consultation fee/i);
      if (path === botox) assert.match(draft, /botox/i);
      else {
        if (path === odisha) assert.match(draft, /hair fall/i);
        assert.equal($("#plan-visit input[type=checkbox]").length, 1);
        assert.equal($("#plan-visit select").length, 3);
        assert.deepEqual(
          $("#plan-visit select")
            .last()
            .find("option")
            .toArray()
            .map((el) => $(el).val()),
          ["", "11:00", "17:00"],
        );
        assert.ok(
          $("#plan-visit option")
            .toArray()
            .some((node) => $(node).text() === "Sambalpur"),
        );
        assert.ok($('#plan-visit a[href="tel:+919238321888"]').length);
      }
    }
  }
}
