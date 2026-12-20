import { useMemo } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import CartDrawer from "@/features/cart/components/CartDrawer";
import { useCartDrawer } from "@/features/cart/context/CartDrawerContext";
import ProductCard from "@/features/catalog/components/ProductCard";
import { getStyleProducts, stylePagePath, stylePages, type StylePage as StylePageData } from "@/features/catalog/data/style-pages";
import Footer from "@/features/navigation/components/Footer";
import Navbar from "@/features/navigation/components/Navbar";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/shared/ui/accordion";

interface StylePageProps {
  page: StylePageData;
}

const StylePage = ({ page }: StylePageProps) => {
  const { isOpen, openDrawer, closeDrawer } = useCartDrawer();
  const styleProducts = useMemo(() => getStyleProducts(page), [page]);
  const otherStyles = stylePages.filter((other) => other.slug !== page.slug);

  return (
    <div className="min-h-screen bg-background">
      <Navbar onCartClick={openDrawer} />

      <main className="pt-28 sm:pt-32">
        <section className="container mx-auto max-w-4xl px-4 pt-12 sm:px-6 sm:pt-16">
          <nav aria-label="Breadcrumb" className="mb-4 text-sm font-body text-muted-foreground">
            <Link to="/" className="hover:text-foreground">
              Home
            </Link>
            <span className="mx-2">/</span>
            <Link to="/collection" className="hover:text-foreground">
              Collection
            </Link>
            <span className="mx-2">/</span>
            <span className="text-foreground">{page.navLabel}</span>
          </nav>
          <header>
            <p className="mb-3 text-sm font-body uppercase tracking-[0.3em] text-gold">Shop by Style</p>
            <h1 className="font-display text-4xl font-bold text-foreground sm:text-5xl">{page.heading}</h1>
          </header>
          <div className="mt-6 space-y-4 text-base font-body leading-relaxed text-muted-foreground sm:text-lg">
            {page.intro.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </section>

        <section aria-label={`${page.heading} collection`} className="container mx-auto px-4 py-12 sm:px-6 sm:py-16">
          {styleProducts.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-8 lg:grid-cols-3">
              {styleProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <p className="text-center font-body text-muted-foreground">
              New pieces are on the way.{" "}
              <Link to="/collection" className="font-semibold text-foreground underline">
                Browse the full collection
              </Link>
              .
            </p>
          )}
        </section>

        <section className="border-t border-border/70 bg-card/20 py-12 sm:py-16">
          <div className="container mx-auto max-w-4xl px-4 sm:px-6">
            <h2 className="font-display text-3xl text-foreground">{page.detailsHeading}</h2>
            <div className="mt-4 space-y-4 text-base font-body leading-relaxed text-muted-foreground">
              {page.details.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <h2 className="mt-12 font-display text-3xl text-foreground">Frequently Asked Questions</h2>
            <Accordion type="single" collapsible className="mt-4 w-full">
              {page.faqs.map((faq) => (
                <AccordionItem key={faq.question} value={faq.question}>
                  <AccordionTrigger className="text-left font-semibold text-foreground">{faq.question}</AccordionTrigger>
                  <AccordionContent className="font-body text-muted-foreground">{faq.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        <section className="py-12 sm:py-16">
          <div className="container mx-auto px-4 sm:px-6">
            <h2 className="mb-6 font-display text-3xl text-foreground">Explore More Styles</h2>
            <ul className="flex flex-wrap gap-3">
              {otherStyles.map((other) => (
                <li key={other.slug}>
                  <Link
                    to={stylePagePath(other)}
                    className="group inline-flex items-center gap-1 rounded-full border border-border px-4 py-2 text-sm font-semibold text-foreground transition-colors hover:border-foreground/40"
                  >
                    {other.navLabel}
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <Footer />
      <CartDrawer open={isOpen} onClose={closeDrawer} />
    </div>
  );
};

export default StylePage;
