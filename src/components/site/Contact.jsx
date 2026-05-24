import { motion } from "framer-motion";
import { MapPin, Mail, Phone } from "lucide-react";
import { useState } from "react";

export function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <section id="contact" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <span className="text-xs font-bold uppercase tracking-widest text-brand">
            Get in touch
          </span>
          <h2 className="mt-3 text-4xl md:text-5xl font-extrabold">
            Say hello to <span className="text-brand">FreshBite</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <motion.form
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
              setTimeout(() => setSent(false), 3000);
              e.target.reset();
            }}
            className="rounded-3xl bg-card p-8 border border-border shadow-sm space-y-5"
          >
            <div>
              <label className="text-sm font-semibold">Name</label>
              <input
                required
                className="mt-2 w-full rounded-xl border border-border bg-background px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand/40"
                placeholder="Your name"
              />
            </div>
            <div>
              <label className="text-sm font-semibold">Email</label>
              <input
                required
                type="email"
                className="mt-2 w-full rounded-xl border border-border bg-background px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand/40"
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label className="text-sm font-semibold">Message</label>
              <textarea
                required
                rows={5}
                className="mt-2 w-full rounded-xl border border-border bg-background px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand/40 resize-none"
                placeholder="How can we help?"
              />
            </div>
            <motion.button
              whileTap={{ scale: 0.97 }}
              whileHover={{ scale: 1.02 }}
              type="submit"
              className="w-full rounded-full bg-brand text-brand-foreground py-3.5 font-semibold shadow-lg shadow-brand/30 cursor-pointer"
            >
              {sent ? "Message Sent ✓" : "Send Message"}
            </motion.button>
          </motion.form>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-3xl overflow-hidden border border-border shadow-sm relative min-h-[400px] bg-gradient-to-br from-brand/20 via-accent-green/10 to-cream"
          >
            <div
              className="absolute inset-0 opacity-30 bg-cover bg-center"
              style={{
                backgroundImage:
                  "url(https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=1200&q=80)",
              }}
            />

            <div className="relative p-8 h-full flex flex-col justify-end">
              <div className="rounded-2xl bg-card/95 backdrop-blur p-6 space-y-4 border border-border">
                <h3 className="font-bold text-xl">Visit Our Kitchen</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex gap-3">
                    <MapPin className="h-5 w-5 text-brand shrink-0" />
                    <span>123 Garden Street, Brooklyn, NY 11201</span>
                  </div>
                  <div className="flex gap-3">
                    <Mail className="h-5 w-5 text-brand shrink-0" />
                    <span>hello@freshbite.com</span>
                  </div>
                  <div className="flex gap-3">
                    <Phone className="h-5 w-5 text-brand shrink-0" />
                    <span>+1 (555) 123-4567</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
