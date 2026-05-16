"use client";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiChat, HiX } from "react-icons/hi";
import { FaRobot, FaUser } from "react-icons/fa";

interface Message {
  id: number;
  text: string;
  isBot: boolean;
}

const faqResponses: Record<string, string> = {
  "pago": "Aceptamos **transferencia bancaria** y **efectivo**. El pago se realiza cuando recibís el producto, no antes.",
  "envio": "Hacemos envíos a todo el país. También tenemos punto de encuentro si estás cerca. Consultanos por el costo según tu ubicación.",
  "compra": "1. Elegí tus productos del catálogo\n2. Agregalos al carrito\n3. Hacé tu pedido por WhatsApp\n4. Recibí el producto\n5. Probalo y recién ahí pagá",
  "garantia": "Todos nuestros productos tienen garantía. Si algo no funciona correctamente, te lo cambiamos sin problema.",
  "producto": "Podés navegar nuestro catálogo en la sección Productos. Usá los filtros por categoría para encontrar lo que buscás.",
  "devolucion": "Aceptamos devoluciones. Si el producto no es lo que esperabas, contactanos dentro de los 7 días.",
  "horario": "Nuestro horario de atención es de Lunes a Viernes de 9:00 a 19:00 y Sábados de 10:00 a 14:00.",
};

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { id: 1, text: "¡Hola! Soy NexBot, tu asistente virtual. ¿En qué puedo ayudarte?", isBot: true },
  ]);
  const [input, setInput] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const getBotResponse = (userMsg: string): string => {
    const msg = userMsg.toLowerCase();
    if (msg.includes("pago") || msg.includes("transferencia") || msg.includes("efectivo") || msg.includes("tarjeta"))
      return faqResponses.pago;
    if (msg.includes("envio") || msg.includes("envío") || msg.includes("envían") || msg.includes("delivery"))
      return faqResponses.envio;
    if (msg.includes("compr") || msg.includes("pedir") || msg.includes("como") || msg.includes("cómo"))
      return faqResponses.compra;
    if (msg.includes("garantia") || msg.includes("garantía") || msg.includes("falla") || msg.includes("roto"))
      return faqResponses.garantia;
    if (msg.includes("product") || msg.includes("catálogo") || msg.includes("catalogo") || msg.includes("busco"))
      return faqResponses.producto;
    if (msg.includes("devolucion") || msg.includes("devolución") || msg.includes("cambio") || msg.includes("reembolso"))
      return faqResponses.devolucion;
    if (msg.includes("horario") || msg.includes("atencion") || msg.includes("atención") || msg.includes("abierto"))
      return faqResponses.horario;
    return (
      "Puedo ayudarte con información sobre:\n\n" +
      "💳 **Formas de pago**\n" +
      "🚚 **Envíos**\n" +
      "🛒 **Cómo comprar**\n" +
      "✅ **Garantía y devoluciones**\n" +
      "📦 **Productos**\n" +
      "⏰ **Horarios de atención**\n\n" +
      "¿Sobre qué tema querés saber más?"
    );
  };

  const handleSend = () => {
    if (!input.trim()) return;
    const userMsg = input.trim();
    setMessages((prev) => [...prev, { id: Date.now(), text: userMsg, isBot: false }]);
    setInput("");

    setTimeout(() => {
      const botResponse = getBotResponse(userMsg);
      setMessages((prev) => [...prev, { id: Date.now() + 1, text: botResponse, isBot: true }]);
    }, 500);
  };

  return (
    <>
      <motion.button
        onClick={() => setOpen(true)}
        className="fixed bottom-6 right-24 z-40 w-14 h-14 bg-gradient-to-r from-primary-600 to-primary-500 rounded-full flex items-center justify-center text-white shadow-lg shadow-primary-500/30 hover:shadow-primary-500/50 hover:scale-110 transition-all"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1.2, type: "spring" }}
      >
        <HiChat className="w-7 h-7" />
      </motion.button>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50"
            />
            <motion.div
              initial={{ opacity: 0, y: 100, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 100, scale: 0.9 }}
              className="fixed bottom-6 right-6 w-80 sm:w-96 h-[500px] bg-dark-900 border border-dark-700 rounded-2xl shadow-2xl shadow-primary-500/10 z-50 flex flex-col overflow-hidden"
            >
              <div className="bg-gradient-to-r from-primary-700 to-primary-600 p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                    <FaRobot className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold text-sm">NexBot</h3>
                    <p className="text-primary-200 text-xs">Asistente 24/7</p>
                  </div>
                </div>
                <button onClick={() => setOpen(false)} className="text-white/80 hover:text-white">
                  <HiX className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {messages.map((msg) => (
                  <div key={msg.id} className={`flex ${msg.isBot ? "justify-start" : "justify-end"}`}>
                    <div
                      className={`max-w-[80%] p-3 rounded-2xl ${
                        msg.isBot
                          ? "bg-dark-800 text-dark-100 rounded-tl-sm"
                          : "bg-primary-700 text-white rounded-tr-sm"
                      }`}
                    >
                      <div className="flex items-center gap-2 mb-1">
                        {msg.isBot ? (
                          <FaRobot className="w-3 h-3 text-primary-400" />
                        ) : (
                          <FaUser className="w-3 h-3 text-white/70" />
                        )}
                        <span className="text-[10px] opacity-70">{msg.isBot ? "NexBot" : "Vos"}</span>
                      </div>
                      <p className="text-sm whitespace-pre-line">{msg.text}</p>
                    </div>
                  </div>
                ))}
                <div ref={messagesEndRef} />
              </div>

              <div className="p-3 border-t border-dark-800">
                <div className="flex gap-2">
                  <input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSend()}
                    placeholder="Escribí tu consulta..."
                    className="flex-1 px-4 py-2.5 bg-dark-800 border border-dark-700 rounded-xl text-sm text-white placeholder-dark-500 outline-none focus:border-primary-500 transition-colors"
                  />
                  <button
                    onClick={handleSend}
                    className="px-4 py-2.5 bg-primary-600 hover:bg-primary-500 rounded-xl text-white text-sm font-medium transition-colors"
                  >
                    Enviar
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
