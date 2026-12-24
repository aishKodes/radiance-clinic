import assert from "node:assert/strict";
import { load } from "cheerio";

export async function verifyClinicPaths(base) {
  const botox = "/botox-treatment-bhubaneswar";
  const hair = "/hair-loss-clinic-bhubaneswar";
  const planner = "/locations#plan-visit";
  const paths = new Map([
    ["/", [botox, hair, planner]],
    [
      "/treatments",
      [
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
        "/concerns/hair-loss-scalp/hair-loss",
        "/concerns/hair-loss-scalp/hair-thinning",
        planner,
      ],
    ],
    [botox, ["#botox-cost", "#botox-safety", planner]],
    ["/locations", [botox, hair]],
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
    if (path === botox || path === "/locations") {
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
        assert.equal($("#plan-visit select").length, 3);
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
