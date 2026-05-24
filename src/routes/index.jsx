import { createFileRoute } from "@tanstack/react-router";
import { CartProvider } from "@/context/CartContext";
import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { About } from "@/components/site/About";
import { FeaturedProducts } from "@/components/site/FeaturedProducts";
import { Testimonials } from "@/components/site/Testimonials";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";
import { CartWidget } from "@/components/site/CartWidget";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "FreshBite - Fresh Organic Food Delivered Fast" },
      {
        name: "description",
        content:
          "Chef-crafted organic meals made from locally sourced ingredients, delivered hot to your door in under 30 minutes.",
      },
      { property: "og:title", content: "FreshBite - Fresh Organic Food Delivered Fast" },
      {
        property: "og:description",
        content: "Premium organic meals delivered to your door.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <CartProvider>
      <Navbar />
      <main>
        <Hero />
        <About />
        <FeaturedProducts />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <CartWidget />
    </CartProvider>
  );
}
