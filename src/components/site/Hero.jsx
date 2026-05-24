import { motion } from "framer-motion";

export function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1920&q=80)",
        }}
      />

      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center text-white">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur border border-white/20 px-4 py-1.5 text-xs font-medium uppercase tracking-wider"
        >
          <span className="h-2 w-2 rounded-full bg-accent-green" />
          100% Organic · Farm to Table
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="mt-6 text-5xl md:text-7xl font-extrabold leading-[1.05]"
        >
          Fresh Food, <span className="text-brand">Premium Taste</span>
          <br /> Delivered Fast
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-6 text-lg md:text-xl text-white/80 max-w-2xl mx-auto"
        >
          Chef-crafted organic meals made from locally sourced ingredients — delivered hot to your
          door in under 30 minutes.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="#menu"
            className="inline-flex items-center rounded-full bg-brand text-brand-foreground px-8 py-4 font-semibold shadow-lg shadow-brand/30"
          >
            Order Now
          </motion.a>
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="#menu"
            className="inline-flex items-center rounded-full border-2 border-white/30 backdrop-blur bg-white/10 text-white px-8 py-4 font-semibold hover:bg-white/20"
          >
            View Menu
          </motion.a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-16 grid grid-cols-3 gap-6 max-w-xl mx-auto text-center"
        >
          {[
            ["10k+", "Happy Customers"],
            ["4.9★", "Average Rating"],
            ["30min", "Avg Delivery"],
          ].map(([n, l]) => (
            <div key={l}>
              <div className="text-2xl md:text-3xl font-bold text-brand">{n}</div>
              <div className="text-xs md:text-sm text-white/70 mt-1">{l}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
