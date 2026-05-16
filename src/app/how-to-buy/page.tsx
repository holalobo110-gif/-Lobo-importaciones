"use client";
import { motion } from "framer-motion";
import Scene3D from "@/components/three/Scene3D";
import Navbar from "@/components/Navbar";
import WhatsAppButton from "@/components/WhatsAppButton";
import Chatbot from "@/components/Chatbot";
import Footer from "@/components/Footer";

export default function HowToBuyPage() {
  const steps = [
    { num: "01", title: "Explorá el Catálogo", desc: "Navegá nuestros productos por categorías o usá el buscador. Encontrá lo que necesitás." },
    { num: "02", title: "Agregá al Carrito", desc: "Seleccioná los productos que te interesen. Podés ajustar cantidades antes de finalizar." },
    { num: "03", title: "Pedí por WhatsApp", desc: "Hacé clic en 'Pedir por WhatsApp'. Se generará automáticamente un mensaje con tu pedido." },
    { num: "04", title: "Coordinamos la Entrega", desc: "Te contactamos para coordinar el envío a tu domicilio o un punto de encuentro." },
    { num: "05", title: "Recibí y Probá", desc: "Recibí el producto y probalo con total tranquilidad. Sin apuros." },
    { num: "06", title: "Pagá si Te Gusta", desc: "Si todo está bien, realizás el pago. Transferencia bancaria o efectivo." },
  ];

  return (
    <>
      <Scene3D />
      <Navbar />
      <div className="relative z-10 min-h-screen pt-28 pb-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
            <span className="text-primary-400 text-sm font-medium uppercase tracking-wider">Guía de Compra</span>
            <h1 className="text-3xl sm:text-5xl font-bold text-white mt-2">Cómo Comprar</h1>
            <p className="text-dark-400 mt-3">Comprar en Lobo Importaciones es fácil, rápido y seguro.</p>
          </motion.div>

          <div className="space-y-6 mb-12">
            {steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="flex gap-6 p-6 rounded-2xl bg-dark-800/30 border border-dark-700/50 hover:border-primary-500/30 transition-all"
              >
                <div className="flex-shrink-0 w-16 h-16 rounded-xl bg-primary-500/10 flex items-center justify-center">
                  <span className="text-2xl font-bold text-primary-400">{step.num}</span>
                </div>
                <div className="flex items-center">
                  <div>
                    <h3 className="text-white font-semibold text-lg">{step.title}</h3>
                    <p className="text-dark-400 text-sm mt-1">{step.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="p-8 rounded-2xl bg-gradient-to-r from-primary-600/10 to-accent-600/10 border border-primary-500/20 text-center"
          >
            <h3 className="text-xl font-bold text-white mb-4">Formas de Pago</h3>
            <div className="flex flex-wrap justify-center gap-4">
              <div className="px-6 py-3 rounded-xl bg-dark-800/50 border border-dark-700 text-dark-200 text-sm">
                💳 Transferencia Bancaria
              </div>
              <div className="px-6 py-3 rounded-xl bg-dark-800/50 border border-dark-700 text-dark-200 text-sm">
                💵 Efectivo
              </div>
            </div>
            <p className="text-dark-400 text-sm mt-6">
              ✅ El cliente puede probar el producto antes de concretar la compra.
            </p>
          </motion.div>
        </div>
      </div>
      <Chatbot />
      <WhatsAppButton />
      <Footer />
    </>
  );
}
