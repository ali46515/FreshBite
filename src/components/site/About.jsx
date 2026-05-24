import { motion } from "framer-motion";
import { Sprout, Heart, Truck } from "lucide-react";

const items = [
  { icon: Sprout, title: "Locally Sourced", text: "Ingredients from organic farms near you." },
  { icon: Heart, title: "Health First", text: "Balanced macros, zero processed junk." },
  { icon: Truck, title: "Fast Delivery", text: "From kitchen to door in under 30 min." },
];

export function About() {
  return (
    <section id="about" className="py-24 px-6 bg-cream">
      <div className="max-w-5xl mx-auto text-center">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-xs font-bold uppercase tracking-widest text-brand"
        >
          Our Story
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="mt-3 text-4xl md:text-5xl font-extrabold"
        >
          Food that loves you back
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mt-6 text-lg text-foreground/70 max-w-2xl mx-auto"
        >
          FreshBite started in a tiny kitchen with one big idea — that delicious food should also
          nourish you. Today, we craft thousands of organic meals daily, built around freshness,
          flavor, and the planet.
        </motion.p>

        <div className="mt-16 grid md:grid-cols-3 gap-6">
          {items.map((it, i) => (
            <motion.div
              key={it.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="rounded-2xl bg-card p-8 shadow-sm border border-border text-left"
            >
              <div className="h-12 w-12 rounded-xl bg-brand/10 text-brand flex items-center justify-center">
                <it.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 font-bold text-lg">{it.title}</h3>
              <p className="mt-2 text-sm text-foreground/65">{it.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
