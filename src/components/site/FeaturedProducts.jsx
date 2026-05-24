import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { products } from "@/data/products"

export function FeaturedProducts() {
  const { add } = useCart();

  return (
    <section id="menu" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-brand">Our Menu</span>
            <h2 className="mt-3 text-4xl md:text-5xl font-extrabold">
              Today's <span className="text-brand">favorites</span>
            </h2>
          </div>
          <p className="text-foreground/65 max-w-md">
            Handpicked seasonal dishes from our chefs. Fresh today, gone tomorrow.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((p, i) => (
            <motion.article
              key={p.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ y: -6 }}
              className="group rounded-3xl overflow-hidden bg-card border border-border shadow-sm hover:shadow-xl transition-shadow"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={p.image}
                  alt={p.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />

                {p.tag && (
                  <span className="absolute top-4 left-4 rounded-full bg-accent-green text-white text-xs font-semibold px-3 py-1">
                    {p.tag}
                  </span>
                )}
              </div>
              <div className="p-6">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-bold text-lg">{p.name}</h3>
                  <div className="text-brand font-extrabold text-lg">${p.price.toFixed(2)}</div>
                </div>
                <motion.button
                  whileTap={{ scale: 0.95 }}                  
                  onClick={() => add(p)}
                  className="mt-5 w-full inline-flex items-center justify-center gap-2 rounded-full bg-foreground text-background px-4 py-3 font-semibold text-sm hover:bg-brand cursor-pointer transition-colors"
                >
                  <Plus className="h-4 w-4" /> Add to Cart
                </motion.button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
