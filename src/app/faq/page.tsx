"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiChevronDown } from "react-icons/hi";
import Scene3D from "@/components/three/Scene3D";
import Navbar from "@/components/Navbar";
import WhatsAppButton from "@/components/WhatsAppButton";
import Chatbot from "@/components/Chatbot";
import Footer from "@/components/Footer";

const faqs = [
  {
    q: "¿Cómo funciona eso de 'probar antes de pagar'?",
    a: "Es muy simple: recibís el producto, lo revisás, lo probás con tranquilidad, y si todo está bien, recién ahí realizás el pago. Queremos que estés 100% seguro de tu compra.",
  },
  {
    q: "¿Cuáles son las formas de pago?",
    a: "Aceptamos transferencia bancaria y efectivo. El pago se realiza cuando recibís el producto y verificás que está en condiciones.",
  },
  {
    q: "¿Hacen envíos a todo el país?",
    a: "Sí, hacemos envíos a toda Argentina. El costo varía según tu ubicación. También tenemos punto de encuentro en San Miguel de Tucumán.",
  },
  {
    q: "¿Cuánto tardan los envíos?",
    a: "Depende de tu ubicación. Generalmente los envíos tardan entre 3 y 7 días hábiles. Una vez coordinado, te damos un número de seguimiento.",
  },
  {
    q: "¿Qué garantía tienen los productos?",
    a: "Todos nuestros productos tienen garantía. Si algo no funciona correctamente, te lo cambiamos sin problema. También aceptamos devoluciones dentro de los 7 días.",
  },
  {
    q: "¿Puedo devolver un producto?",
    a: "Sí, aceptamos devoluciones dentro de los 7 días posteriores a la recepción. El producto debe estar en el mismo estado en que fue entregado.",
  },
  {
    q: "¿Los productos son originales?",
    a: "Sí, trabajamos con importación directa de fabricantes y distribuidores oficiales. Todos nuestros productos son 100% originales.",
  },
  {
    q: "¿Tienen atención al cliente?",
    a: "Sí, nuestro horario de atención es de lunes a viernes de 9:00 a 19:00 y sábados de 10:00 a 14:00. También podés consultar a nuestro chatbot 24/7.",
  },
];

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <>
      <Scene3D />
      <Navbar />
      <div className="relative z-10 min-h-screen pt-28 pb-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
            <span className="text-primary-400 text-sm font-medium uppercase tracking-wider">FAQ</span>
            <h1 className="text-3xl sm:text-5xl font-bold text-white mt-2">Preguntas Frecuentes</h1>
            <p className="text-dark-400 mt-3">Todo lo que necesitás saber antes de comprar.</p>
          </motion.div>

          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="rounded-2xl bg-dark-800/30 border border-dark-700/50 overflow-hidden"
              >
                <button
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  className="w-full flex items-center justify-between p-5 text-left"
                >
                  <span className="text-white font-medium pr-4">{faq.q}</span>
                  <HiChevronDown
                    className={`w-5 h-5 text-dark-400 transition-transform ${
                      openIndex === i ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <AnimatePresence>
                  {openIndex === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <p className="px-5 pb-5 text-dark-400 text-sm leading-relaxed">{faq.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
      <Chatbot />
      <WhatsAppButton />
      <Footer />
    </>
  );
}
