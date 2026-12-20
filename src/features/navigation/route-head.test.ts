import { describe, expect, it } from "vitest";
import { buildProductSeoName } from "@/features/navigation/route-head";

const seoName = (name: string, category = "Party Wear", department: "women" | "men" | "jewelry" = "women") =>
  buildProductSeoName({ name, category, department });

describe("buildProductSeoName", () => {
  it("inserts Afghan before the first style or garment word", () => {
    expect(seoName("Green Hazaragi Dress")).toBe("Green Afghan Hazaragi Dress");
    expect(seoName("Blue Long Cheerma Dozi Dress")).toBe("Blue Long Afghan Cheerma Dozi Dress");
    expect(seoName("Royal Blue 3 Piece Suit")).toBe("Royal Blue 3 Piece Afghan Suit");
    expect(seoName("1 Layer Pound Silver Set", "925 Silver", "jewelry")).toBe("1 Layer Pound Afghan Silver Set");
  });

  it("adds Bridal to bridal products whose name does not say it", () => {
    expect(seoName("Naz Dress", "Bridal")).toBe("Naz Afghan Bridal Dress");
    expect(seoName("Burgundy Bridal Dress", "Bridal")).toBe("Burgundy Afghan Bridal Dress");
  });

  it("adds the Perahan Tunban spelling for men's parantoban", () => {
    expect(seoName("Men's Grey Parantoban", "Machine Made", "men")).toBe(
      "Men's Grey Afghan Parantoban (Perahan Tunban)",
    );
  });

  it("drops pre-order labels and duplicate counters", () => {
    expect(seoName("Handmade Cheerma Dozi Dress (Pre-Order Only)")).toBe("Handmade Afghan Cheerma Dozi Dress");
    expect(seoName("Red Bridal Cheerma Dozi Dress 2", "Bridal")).toBe("Red Afghan Bridal Cheerma Dozi Dress");
  });

  it("keeps names that already say Afghan and falls back when no keyword matches", () => {
    expect(seoName("Afghan Kochi Dress")).toBe("Afghan Kochi Dress");
    expect(seoName("Velvet Vest")).toBe("Velvet Vest Afghan Clothing");
  });
});
