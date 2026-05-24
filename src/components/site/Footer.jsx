import { Facebook, Instagram, Twitter, Leaf } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-foreground text-background py-14 px-6">
      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-10 items-center">
        <div className="flex items-center gap-2 font-display font-extrabold text-2xl">
          <span className="inline-flex items-center justify-center h-10 w-10 rounded-xl bg-brand text-brand-foreground">
            <Leaf className="h-5 w-5" />
          </span>
          Fresh<span className="text-brand">Bite</span>
        </div>

        <p className="text-center text-background/60 text-sm">
          Crafted with love. Delivered with care.
        </p>

        <div className="flex md:justify-end gap-3">
          {[Facebook, Instagram, Twitter].map((Ic, i) => (
            <a
              key={i}
              href="#"
              className="h-10 w-10 rounded-full bg-background/10 hover:bg-brand transition-colors flex items-center justify-center"
              aria-label="social"
            >
              <Ic className="h-4 w-4" />
            </a>
          ))}
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-10 pt-6 border-t border-background/10 text-center text-xs text-background/50">
        © {new Date().getFullYear()} FreshBite. All rights reserved.
      </div>
    </footer>
  );
}
