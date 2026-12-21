import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import test from "node:test";
import {
  homeContent,
  managerNames,
  serviceContent,
  serviceImages,
  serviceNames,
  serviceSlugs,
  type Locale,
} from "../app/lib/site-data";

test("provides all seven approved service categories in their specified order", () => {
  assert.deepEqual(serviceSlugs, [
    "swimming-pools",
    "sauna",
    "jacuzzi-spa",
    "water-fountains",
    "landscaping",
    "maintenance-renovation",
    "equipment-spare-parts",
  ]);
});

test("every service has complete Arabic and English page content and local reference imagery", () => {
  const locales: Locale[] = ["ar", "en"];
  const imagePaths = serviceSlugs.map((slug) => serviceImages[slug]);
  assert.equal(new Set(imagePaths).size, serviceSlugs.length);
  for (const imagePath of imagePaths) {
    assert.ok(existsSync(new URL(`../public${imagePath}`, import.meta.url)));
  }

  for (const lang of locales) {
    for (const slug of serviceSlugs) {
      const content = serviceContent[lang][slug];
      assert.ok(serviceNames[lang][slug]);
      assert.ok(content.title);
      assert.ok(content.description);
      assert.ok(content.alt);
      assert.ok(content.introduction);
      assert.ok(content.overview);
      assert.ok(content.work.length >= 4);
      assert.ok(content.equipment);
      assert.match(serviceImages[slug], /^\/images\/services\//);
    }
  }
});

test("uses the corrected General Manager names in both languages", () => {
  assert.equal(managerNames.ar, "عبدالرحمن عمر صالحية");
  assert.equal(managerNames.en, "Abdelrahman Omar Salheya");
});

test("ships a local hero poster and video fallback", () => {
  assert.ok(existsSync(new URL("../public/images/hero/villa-pool-poster.webp", import.meta.url)));
  assert.ok(existsSync(new URL("../public/videos/villa-pool-cinematic.mp4", import.meta.url)));
});

test("lists the complete project lifecycle in both languages", () => {
  assert.deepEqual(homeContent.en.capabilities, [
    "Design",
    "Construction",
    "Supply",
    "Installation",
    "Maintenance",
    "Renovation",
  ]);
  assert.deepEqual(homeContent.ar.capabilities, [
    "التصميم",
    "الإنشاء",
    "التوريد",
    "التركيب",
    "الصيانة",
    "التجديد",
  ]);
});
