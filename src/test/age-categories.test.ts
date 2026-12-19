import { describe, expect, it } from "vitest";
import { ageGroups, getPackage, packagesByAge } from "@/data/packages";

describe("Age categories", () => {
  const categories = [
    { age: "3-4", cover: "animali-del-bosco", kits: ["cuccioli-da-trovare", "trenino-scomparso", "animali-del-bosco", "festa-delle-fate"] },
    { age: "5-7", cover: "dinosauri-in-azione", kits: ["il-regno-delle-principesse", "missione-spia", "pirati-del-tesoro", "dinosauri-in-azione"] },
    { age: "8-10", cover: "agenti-segreti", kits: ["escape-room", "scienziati-pazzi", "detective-in-azione", "agenti-segreti"] },
    { age: "11+", cover: "mystery-party", kits: ["mystery-party", "laboratorio-segreto", "incantesimo-perduto", "sopravvivenza-nel-bosco"] },
  ];

  for (const category of categories) {
    it(`${category.age} includes 4 hunts, 2 outdoor and 2 indoor`, () => {
      const kits = packagesByAge(category.age);
      expect(kits).toHaveLength(4);
      expect(kits.filter((kit) => kit.place === "All'aperto")).toHaveLength(2);
      expect(kits.filter((kit) => kit.place === "Casa")).toHaveLength(2);
    });

    it(`${category.cover} opens only the ${category.age} category`, () => {
      const preview = ageGroups.find((group) => group.featuredSlug === category.cover);
      expect(preview?.value).toBe(category.age);
      expect(getPackage(category.cover)?.ageRange).toBe(category.age);
      expect(packagesByAge(preview?.value ?? "").map((kit) => kit.slug)).toEqual(category.kits);
    });
  }
});