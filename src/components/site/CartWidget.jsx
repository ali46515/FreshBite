import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, X, Trash2 } from "lucide-react";
import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { CheckoutModal } from "./CheckoutModal";

export function CartWidget() {
  const { items, remove, clear, count, total } = useCart();
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [open, setOpen] = useState(false);

  return (
    <>
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.92 }}
        onClick={() => setOpen((o) => !o)}
        className="fixed bottom-6 right-6 z-50 h-16 w-16 rounded-full bg-brand text-brand-foreground shadow-2xl shadow-brand/40 flex items-center justify-center cursor-pointer"
        aria-label="Cart"
      >
        <ShoppingBag className="h-6 w-6" />
        <AnimatePresence>
          {count > 0 && (
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
              className="absolute -top-1 -right-1 h-6 w-6 rounded-full bg-foreground text-background text-xs font-bold flex items-center justify-center border-2 border-background"
            >
              {count}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-28 right-6 z-50 w-[calc(100vw-3rem)] sm:w-96 bg-card rounded-3xl border border-border shadow-2xl overflow-hidden"
          >
            <div className="flex items-center justify-between p-5 border-b border-border">
              <div className="font-bold">Your Cart ({count})</div>
              <button
                onClick={() => setOpen(false)}
                className="h-8 w-8 rounded-lg hover:bg-muted flex items-center justify-center"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-80 overflow-y-auto">
              {items.length === 0 ? (
                <div className="p-10 text-center text-sm text-foreground/60">
                  Your cart is empty. Add something delicious!
                </div>
              ) : (
                <ul className="divide-y divide-border">
                  {items.map((it) => (
                    <li key={it.id} className="flex gap-3 p-4 items-center">
                      <img
                        src={it.image}
                        alt={it.name}
                        className="h-14 w-14 rounded-xl object-cover"
                      />

                      <div className="flex-1 min-w-0">
                        <div className="font-semibold text-sm truncate">{it.name}</div>
                        <div className="text-xs text-foreground/60">
                          {it.qty} × ${it.price.toFixed(2)}
                        </div>
                      </div>
                      <button
                        onClick={() => remove(it.id)}
                        className="h-8 w-8 rounded-lg hover:bg-destructive/10 text-destructive flex items-center justify-center cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <div className="p-5 border-t border-border space-y-3 bg-muted/30">
                <div className="flex items-center justify-between font-bold">
                  <span>Total</span>
                  <span className="text-brand">${total.toFixed(2)}</span>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={clear}
                    className="flex-1 rounded-full border border-border py-2.5 text-sm font-semibold hover:bg-muted cursor-pointer"
                  >
                    Clear
                  </button>
                  <button
                    onClick={() => {
                      setOpen(false);
                      setCheckoutOpen(true);
                    }}
                    className="flex-1 rounded-full bg-brand text-brand-foreground py-2.5 text-sm font-semibold hover:bg-brand/90 cursor-pointer"
                  >
                    Checkout
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <CheckoutModal open={checkoutOpen} onClose={() => setCheckoutOpen(false)} />
    </>
  );
}
