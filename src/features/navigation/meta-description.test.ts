import { describe, expect, it } from "vitest";
import { products } from "@/features/catalog/data/products";
import { buildRouteHead, toMetaDescription } from "@/features/navigation/route-head";

describe("toMetaDescription", () => {
  it("keeps short descriptions whole", () => {
    expect(toMetaDescription("A short   description.")).toBe("A short description.");
  });

  it("uses the first paragraph when the full text is too long", () => {
    const lead = "A green Afghan bridal dress in Banaras brocade.";
    expect(toMetaDescription(`${lead}\n\n${"More detail. ".repeat(20)}`)).toBe(lead);
  });

  it("truncates when even the first paragraph is too long", () => {
    const result = toMetaDescription("word ".repeat(60));
    expect(result.length).toBeLessThanOrEqual(160);
    expect(result.endsWith("...")).toBe(true);
  });

  it("gives every product a complete meta description", () => {
    for (const product of products) {
      const { description } = buildRouteHead(`/products/${encodeURIComponent(product.id)}`);
      expect(description.length, product.id).toBeLessThanOrEqual(160);
      expect(description.endsWith("..."), product.id).toBe(false);
    }
  });
});
