import { motion, AnimatePresence } from "framer-motion";
import { X, CheckCircle2, Loader2, CreditCard, Truck, Wallet } from "lucide-react";
import { useState, useEffect } from "react";
import { useCart } from "@/context/CartContext";

export function CheckoutModal({ open, onClose }) {
  const { items, total, clear } = useCart();
  const [step, setStep] = useState("details");
  const [form, setForm] = useState({
    name: "",
    email: "",
    address: "",
    city: "",
    zip: "",
    payment: "card",
    cardNumber: "",
    expiry: "",
    cvc: "",
  });
  const [orderId, setOrderId] = useState("");

  const deliveryFee = items.length > 0 ? 2.99 : 0;
  const tax = +(total * 0.08).toFixed(2);
  const grandTotal = +(total + deliveryFee + tax).toFixed(2);

  const update = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const valid =
    form.name.trim() &&
    /\S+@\S+\.\S+/.test(form.email) &&
    form.address.trim() &&
    form.city.trim() &&
    form.zip.trim() &&
    (form.payment === "cod" ||
      (form.cardNumber.replace(/\s/g, "").length >= 12 &&
        form.expiry.trim() &&
        form.cvc.trim().length >= 3));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!valid) return;
    setStep("processing");
    await new Promise((r) => setTimeout(r, 1600));
    setOrderId("FB-" + Math.random().toString(36).slice(2, 8).toUpperCase());
    setStep("success");
  };

  const handleClose = () => {
    if (step === "success") clear();
    setStep("details");
    onClose();
  };

  useEffect(() => {
    if (!open) return;
    const onFocusIn = (e) => {
      console.log("window focusin -> target:", e.target);
      console.log("document.activeElement:", document.activeElement);
    };
    const onFocusOut = (e) => {
      console.log("window focusout -> target:", e.target);
      console.log("document.activeElement:", document.activeElement);
    };
    const onKeyDown = (e) => {
      console.log("window keydown -> key:", e.key, "target:", e.target);
    };
    const onPointerDown = (e) => {
      console.log("window pointerdown -> target:", e.target);
    };

    window.addEventListener("focusin", onFocusIn);
    window.addEventListener("focusout", onFocusOut);
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("pointerdown", onPointerDown);

    return () => {
      window.removeEventListener("focusin", onFocusIn);
      window.removeEventListener("focusout", onFocusOut);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("pointerdown", onPointerDown);
    };d
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[60] bg-foreground/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
          onClick={handleClose}
        >
          <motion.div
            initial={{ y: 40, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 40, opacity: 0, scale: 0.98 }}
            transition={{ type: "spring", damping: 24, stiffness: 260 }}
            onClick={(e) => e.stopPropagation()}
            onMouseDown={(e) => e.stopPropagation()}
            onTouchStart={(e) => e.stopPropagation()}
            onPointerDown={(e) => e.stopPropagation()}
            onPointerUp={(e) => e.stopPropagation()}
            className="w-full sm:max-w-3xl bg-card rounded-t-3xl sm:rounded-3xl border border-border shadow-2xl overflow-hidden max-h-[92vh] flex flex-col"
          >
            <div className="flex items-center justify-between p-5 border-b border-border">
              <div>
                <div className="text-xs uppercase tracking-wider text-foreground/50">
                  {step === "success" ? "Order confirmed" : "Secure checkout"}
                </div>
                <h2 className="text-xl font-bold">
                  {step === "success" ? "Thank you!" : "Complete your order"}
                </h2>
              </div>
              <button
                onClick={handleClose}
                className="h-10 w-10 rounded-xl hover:bg-muted flex items-center justify-center"
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {step === "details" && (
              <form
                onSubmit={handleSubmit}
                className="flex-1 overflow-y-auto grid md:grid-cols-5 gap-0"
              >
                <div className="md:col-span-3 p-6 space-y-6">
                  <section className="space-y-3">
                    <h3 className="font-bold flex items-center gap-2">
                      <Truck className="h-4 w-4 text-brand" /> Delivery details
                    </h3>
                    <div className="grid sm:grid-cols-2 gap-3">
                      <Input
                        label="Full name"
                        value={form.name}
                        onChange={(v) => update("name", v)}
                        placeholder="Jane Doe"
                      />
                      <Input
                        label="Email"
                        type="email"
                        value={form.email}
                        onChange={(v) => update("email", v)}
                        placeholder="jane@email.com"
                      />
                      <Input
                        label="Address"
                        value={form.address}
                        onChange={(v) => update("address", v)}
                        placeholder="123 Olive St"
                        className="sm:col-span-2"
                      />
                      <Input
                        label="City"
                        value={form.city}
                        onChange={(v) => update("city", v)}
                        placeholder="Brooklyn"
                      />
                      <Input
                        label="ZIP"
                        value={form.zip}
                        onChange={(v) => update("zip", v)}
                        placeholder="11201"
                      />
                    </div>
                  </section>

                  <section className="space-y-3">
                    <h3 className="font-bold flex items-center gap-2">
                      <Wallet className="h-4 w-4 text-brand" /> Payment
                    </h3>
                    <div className="grid grid-cols-2 gap-3">
                      <PayOption
                        active={form.payment === "card"}
                        onClick={() => update("payment", "card")}
                        icon={<CreditCard className="h-4 w-4" />}
                        label="Card"
                      />
                      <PayOption
                        active={form.payment === "cod"}
                        onClick={() => update("payment", "cod")}
                        icon={<Wallet className="h-4 w-4" />}
                        label="Cash on delivery"
                      />
                    </div>
                    {form.payment === "card" && (
                      <div className="grid sm:grid-cols-3 gap-3 pt-1">
                        <Input
                          label="Card number"
                          autoComplete="new-password"
                          data-lpignore="true"
                          value={form.cardNumber}
                          onChange={(v) =>
                            update(
                              "cardNumber",
                              v
                                .replace(/\D/g, "")
                                .slice(0, 16)
                                .replace(/(\d{4})(?=\d)/g, "$1 "),
                            )
                          }
                          placeholder="4242 4242 4242 4242"
                          className="sm:col-span-3"
                        />

                        <Input
                          label="Expiry"
                          value={form.expiry}
                          onChange={(v) => update("expiry", v.replace(/[^\d/]/g, "").slice(0, 5))}
                          placeholder="MM/YY"
                        />
                        <Input
                          label="CVC"
                          autoComplete="cc-csc"
                          type="password"
                          value={form.cvc}
                          onChange={(v) => update("cvc", v.replace(/\D/g, "").slice(0, 4))}
                          placeholder="123"
                        />
                      </div>
                    )}
                  </section>
                </div>

                <aside className="md:col-span-2 bg-muted/40 p-6 space-y-4 border-t md:border-t-0 md:border-l border-border">
                  <h3 className="font-bold">Order summary</h3>
                  <ul className="space-y-3 max-h-48 overflow-y-auto">
                    {items.map((it) => (
                      <li key={it.id} className="flex gap-3 items-center text-sm">
                        <img
                          src={it.image}
                          alt={it.name}
                          className="h-10 w-10 rounded-lg object-cover"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="font-medium truncate">{it.name}</div>
                          <div className="text-xs text-foreground/60">× {it.qty}</div>
                        </div>
                        <div className="font-semibold">${(it.qty * it.price).toFixed(2)}</div>
                      </li>
                    ))}
                  </ul>
                  <div className="space-y-1.5 text-sm pt-3 border-t border-border">
                    <Row label="Subtotal" value={`$${total.toFixed(2)}`} />
                    <Row label="Delivery" value={`$${deliveryFee.toFixed(2)}`} />
                    <Row label="Tax (8%)" value={`$${tax.toFixed(2)}`} />
                    <div className="flex justify-between pt-2 border-t border-border font-bold text-base">
                      <span>Total</span>
                      <span className="text-brand">${grandTotal.toFixed(2)}</span>
                    </div>
                  </div>
                  <button
                    type="submit"
                    disabled={!valid || items.length === 0}
                    className="w-full rounded-full bg-brand text-brand-foreground py-3 font-semibold hover:bg-brand/90 transition disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                  >
                    Pay ${grandTotal.toFixed(2)}
                  </button>
                  <p className="text-[11px] text-center text-foreground/50">
                    Demo checkout — no real payment processed.
                  </p>
                </aside>
              </form>
            )}

            {step === "processing" && (
              <div className="flex-1 flex flex-col items-center justify-center p-16 gap-4">
                <Loader2 className="h-12 w-12 text-brand animate-spin" />
                <p className="font-semibold">Processing your order…</p>
                <p className="text-sm text-foreground/60">
                  Hang tight, we're confirming with the kitchen.
                </p>
              </div>
            )}

            {step === "success" && (
              <div className="flex-1 flex flex-col items-center justify-center p-10 text-center gap-4">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", damping: 12, stiffness: 200 }}
                  className="h-20 w-20 rounded-full bg-accent-green/15 flex items-center justify-center"
                >
                  <CheckCircle2 className="h-12 w-12 text-accent-green" />
                </motion.div>
                <h3 className="text-2xl font-bold">Order placed!</h3>
                <p className="text-foreground/70 max-w-sm">
                  Your order <span className="font-semibold text-foreground">#{orderId}</span> is on
                  its way. Estimated delivery in{" "}
                  <span className="font-semibold text-foreground">25–35 minutes</span>.
                </p>
                <button
                  onClick={handleClose}
                  className="mt-2 rounded-full bg-brand text-brand-foreground px-8 py-3 font-semibold hover:bg-brand/90"
                >
                  Continue browsing
                </button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Input({ label, value, onChange, type = "text", placeholder, className = "" }) {
  return (
    <label className={`block ${className}`}>
      <span className="text-xs font-medium text-foreground/70 mb-1.5 block">{label}</span>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => console.log(`CheckoutModal input focus: ${label}`)}
        onBlur={() => console.log(`CheckoutModal input blur: ${label}`)}
        placeholder={placeholder}
        className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand/20 transition"
        required
      />
    </label>
  );
}

function PayOption({ active, onClick, icon, label }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex items-center gap-2 rounded-xl border px-4 py-3 text-sm font-medium transition ${active ? "border-brand bg-brand/10 text-brand" : "border-border hover:border-foreground/30"
        }`}
    >
      {icon}
      {label}
    </button>
  );
}

function Row({ label, value }) {
  return (
    <div className="flex justify-between text-foreground/70">
      <span>{label}</span>
      <span className="text-foreground font-medium">{value}</span>
    </div>
  );
}
