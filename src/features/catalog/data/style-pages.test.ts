import { describe, expect, it } from "vitest";
import { products, type Product } from "@/features/catalog/data/products";
import { getStyleProducts, productMatchesStyle, stylePagePath, stylePages } from "@/features/catalog/data/style-pages";
import { buildRouteHead } from "@/features/navigation/route-head";
import { getPrerenderPaths } from "@/prerender-entry";

const makeProduct = (overrides: Partial<Product>): Product =>
  ({
    ...products[0],
    name: "Plain Dress",
    fabric: "",
    category: "Party Wear",
    department: "women",
    description: "",
    tags: [],
    availability: "available",
    popularity: 0,
    ...overrides,
  }) as Product;

describe("style pages", () => {
  it("have unique slugs that do not collide with existing routes", () => {
    const slugs = stylePages.map((page) => page.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const slug of slugs) {
      expect(["collection", "about", "faq", "location", "products", "checkout"]).not.toContain(slug);
    }
  });

  it("each have products in the current catalog", () => {
    for (const page of stylePages) {
      expect(getStyleProducts(page).length, page.slug).toBeGreaterThan(0);
    }
  });

  it("match on keywords, categories and departments", () => {
    expect(productMatchesStyle(makeProduct({ name: "Green Hazaragi Dress" }), { keywords: ["hazaragi"] })).toBe(true);
    expect(productMatchesStyle(makeProduct({ tags: ["Cheerma Dozi"] }), { keywords: ["cheerma"] })).toBe(true);
    expect(productMatchesStyle(makeProduct({ category: "Bridal" }), { categories: ["Bridal"] })).toBe(true);
    expect(productMatchesStyle(makeProduct({ department: "men" }), { departments: ["men"] })).toBe(true);
    expect(productMatchesStyle(makeProduct({}), { keywords: ["hazaragi"], categories: ["Bridal"] })).toBe(false);
  });

  it("list in-stock pieces before sold-out ones", () => {
    const soldOut = makeProduct({ id: "a", name: "Banaras A", availability: "sold_out", popularity: 100 });
    const inStock = makeProduct({ id: "b", name: "Banaras B", popularity: 1 });
    expect(getStyleProducts({ match: { keywords: ["banaras"] } }, [soldOut, inStock]).map((p) => p.id)).toEqual([
      "b",
      "a",
    ]);
  });

  it("get their own title, canonical URL and structured data", () => {
    const page = stylePages[0];
    const head = buildRouteHead(stylePagePath(page));
    expect(head.title).toBe(page.title);
    expect(head.description).toBe(page.metaDescription);
    expect(head.canonicalUrl).toBe(`https://www.riasboutique.com/${page.slug}`);
    const types = (head.jsonLd["@graph"] as Array<{ "@type": string }>).map((node) => node["@type"]);
    expect(types).toEqual(expect.arrayContaining(["CollectionPage", "FAQPage", "BreadcrumbList"]));
  });

  it("are prerendered", () => {
    expect(getPrerenderPaths()).toEqual(expect.arrayContaining(stylePages.map(stylePagePath)));
  });
});
