"use client";
import { motion, AnimatePresence } from "framer-motion";
import { HiX, HiTrash, HiMinus, HiPlus } from "react-icons/hi";
import { useCart } from "@/context/CartContext";

interface Props {
  open: boolean;
  onClose: () => void;
}

export default function CartDrawer({ open, onClose }: Props) {
  const { items, removeItem, updateQuantity, total, clearCart } = useCart();

  const generateWhatsAppMessage = () => {
    const lines = items.map(
      (i) =>
        `* ${i.name} x${i.quantity} - $${(
          (i.onSale ? i.salePrice ?? i.price : i.price) * i.quantity
        ).toLocaleString()}`
    );
    const msg = `Hola, quiero realizar este pedido:\n\n${lines.join("\n")}\n\nTotal: $${total.toLocaleString()}`;
    return `https://wa.me/543815436330?text=${encodeURIComponent(msg)}`;
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
          />
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-dark-900 border-l border-dark-800 z-50 flex flex-col"
          >
            <div className="flex items-center justify-between p-4 border-b border-dark-800">
              <h2 className="text-lg font-bold text-white">Carrito</h2>
              <button onClick={onClose} className="p-2 text-dark-400 hover:text-white transition-colors">
                <HiX className="w-6 h-6" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {items.length === 0 ? (
                <div className="text-center text-dark-400 py-12">
                  <p className="text-lg">Tu carrito está vacío</p>
                  <p className="text-sm mt-2">Agregá productos para empezar</p>
                </div>
              ) : (
                items.map((item) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex gap-4 p-3 rounded-xl bg-dark-800/50 border border-dark-700/50"
                  >
                    <div className="w-20 h-20 rounded-lg bg-dark-700 overflow-hidden flex-shrink-0">
                      {item.images[0] ? (
                        <img src={item.images[0]} alt={item.name} className="w-full h-full object-cover" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-dark-500">N/A</div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-medium text-white truncate">{item.name}</h3>
                      <p className="text-sm text-primary-400 mt-1">
                        ${(item.onSale ? item.salePrice ?? item.price : item.price).toLocaleString()}
                      </p>
                      <div className="flex items-center gap-3 mt-2">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="p-1 rounded bg-dark-700 text-dark-300 hover:text-white"
                        >
                          <HiMinus className="w-3 h-3" />
                        </button>
                        <span className="text-sm text-white w-6 text-center">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="p-1 rounded bg-dark-700 text-dark-300 hover:text-white"
                        >
                          <HiPlus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="p-1 text-dark-500 hover:text-red-400 transition-colors self-start"
                    >
                      <HiTrash className="w-4 h-4" />
                    </button>
                  </motion.div>
                ))
              )}
            </div>

            {items.length > 0 && (
              <div className="p-4 border-t border-dark-800 space-y-3">
                <div className="flex justify-between text-lg font-bold text-white">
                  <span>Total</span>
                  <span className="text-primary-400">${total.toLocaleString()}</span>
                </div>
                <div className="text-xs text-dark-400 space-y-1">
                  <p>✅ Probá el producto antes de pagar</p>
                  <p>💳 Pago: Transferencia o Efectivo</p>
                  <p>🚚 Envíos a todo el país</p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={clearCart}
                    className="flex-1 px-4 py-3 rounded-xl border border-dark-700 text-dark-400 hover:text-white hover:border-dark-500 transition-all text-sm"
                  >
                    Vaciar
                  </button>
                  <a
                    href={generateWhatsAppMessage()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 px-4 py-3 rounded-xl bg-gradient-to-r from-primary-600 to-primary-700 text-white text-center text-sm font-medium hover:from-primary-500 hover:to-primary-600 transition-all"
                  >
                    Pedir por WhatsApp
                  </a>
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
