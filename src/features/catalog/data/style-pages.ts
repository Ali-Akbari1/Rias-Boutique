import stylePageContent from "@/content/style-pages.json";
import { products as allProducts, type Product, type ProductDepartment } from "@/features/catalog/data/products";

export interface StylePageFaq {
  question: string;
  answer: string;
}

export interface StylePageMatch {
  categories?: string[];
  departments?: ProductDepartment[];
  keywords?: string[];
}

export interface StylePage {
  slug: string;
  navLabel: string;
  title: string;
  metaDescription: string;
  heading: string;
  intro: string[];
  detailsHeading: string;
  details: string[];
  match: StylePageMatch;
  faqs: StylePageFaq[];
}

// Style landing pages live at the site root (e.g. /hazaragi-dresses) so the URL itself
// matches what people search for.
export const stylePages = stylePageContent.styles as StylePage[];

export const stylePagePath = (page: Pick<StylePage, "slug">) => `/${page.slug}`;

export const getStylePageByPath = (canonicalPath: string) =>
  stylePages.find((page) => stylePagePath(page) === canonicalPath);

const searchableText = (product: Product) =>
  [product.name, product.fabric, product.category, product.description, ...product.tags].join(" ").toLowerCase();

export const productMatchesStyle = (product: Product, match: StylePageMatch) => {
  if (match.departments?.includes(product.department as ProductDepartment)) {
    return true;
  }
  if (match.categories?.some((category) => category.toLowerCase() === product.category.toLowerCase())) {
    return true;
  }
  const text = searchableText(product);
  return Boolean(match.keywords?.some((keyword) => text.includes(keyword.toLowerCase())));
};

// In-stock pieces first, then most popular, so the page leads with what people can buy.
export const getStyleProducts = (page: Pick<StylePage, "match">, products: Product[] = allProducts) =>
  products
    .filter((product) => productMatchesStyle(product, page.match))
    .sort(
      (a, b) =>
        Number(a.availability === "sold_out") - Number(b.availability === "sold_out") ||
        b.popularity - a.popularity,
    );
