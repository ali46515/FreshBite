import { motion } from "framer-motion";
import { Star } from "lucide-react";

const reviews = [
  {
    name: "Sara Khan",
    role: "Designer",
    text: "Honestly the best meal subscription I've tried. Tastes home-cooked, arrives hot.",
    avatar: "https://i.pravatar.cc/100?img=47",
  },
  {
    name: "James Cole",
    role: "Engineer",
    text: "FreshBite saved my weekday lunches. The grilled chicken bowl is unreal.",
    avatar: "https://i.pravatar.cc/100?img=12",
  },
  {
    name: "Mia Roberts",
    role: "Yoga Coach",
    text: "Clean ingredients, generous portions, and zero plastic waste. Love it.",
    avatar: "https://i.pravatar.cc/100?img=32",
  },
];

export function Testimonials() {
  return (
    <section id="reviews" className="py-24 px-6 bg-cream">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <span className="text-xs font-bold uppercase tracking-widest text-brand">Reviews</span>
          <h2 className="mt-3 text-4xl md:text-5xl font-extrabold">Loved by 10,000+ foodies</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {reviews.map((r, i) => (
            <motion.div
              key={r.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="rounded-3xl bg-card p-8 border border-border shadow-sm"
            >
              <div className="flex gap-0.5 text-brand">
                {Array.from({ length: 5 }).map((_, k) => (
                  <Star key={k} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="mt-5 text-foreground/80 leading-relaxed">"{r.text}"</p>
              <div className="mt-6 flex items-center gap-3">
                <img src={r.avatar} alt={r.name} className="h-11 w-11 rounded-full object-cover" />

                <div>
                  <div className="font-semibold text-sm">{r.name}</div>
                  <div className="text-xs text-foreground/60">{r.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
