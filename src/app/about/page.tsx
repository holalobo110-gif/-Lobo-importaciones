"use client";
import { motion } from "framer-motion";
import Scene3D from "@/components/three/Scene3D";
import Navbar from "@/components/Navbar";
import WhatsAppButton from "@/components/WhatsAppButton";
import Chatbot from "@/components/Chatbot";
import Footer from "@/components/Footer";

export default function AboutPage() {
  return (
    <>
      <Scene3D />
      <Navbar />
      <div className="relative z-10 min-h-screen pt-28 pb-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
            <span className="text-primary-400 text-sm font-medium uppercase tracking-wider">Nosotros</span>
            <h1 className="text-3xl sm:text-5xl font-bold text-white mt-2">Sobre Lobo Importaciones</h1>
          </motion.div>

          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="p-8 rounded-2xl bg-dark-800/30 border border-dark-700/50"
            >
              <h2 className="text-2xl font-bold text-white mb-4">Nuestra Historia</h2>
              <p className="text-dark-300 leading-relaxed">
                Lobo Importaciones nació de la necesidad de acercar tecnología e innovación de calidad a precios accesibles. 
                Detectamos que muchas personas querían acceder a productos importados pero se enfrentaban a 
                largas esperas, costos elevados y la desconfianza de comprar sin ver el producto.
              </p>
              <p className="text-dark-300 leading-relaxed mt-4">
                Por eso creamos un modelo diferente: importamos directamente de los mejores fabricantes 
                del mundo y te permitimos probar cada producto antes de pagar. Simple, transparente y confiable.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="p-8 rounded-2xl bg-dark-800/30 border border-dark-700/50"
            >
              <h2 className="text-2xl font-bold text-white mb-4">Nuestra Misión</h2>
              <p className="text-dark-300 leading-relaxed">
                Democratizar el acceso a la innovación global. Creemos que todos merecen tener acceso a 
                herramientas, tecnología y productos de calidad sin tener que preocuparse por la 
                desconfianza o los riesgos de comprar algo que no pueden ver primero.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="p-8 rounded-2xl bg-dark-800/30 border border-dark-700/50"
            >
              <h2 className="text-2xl font-bold text-white mb-4">Nuestros Valores</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                  { title: "Confianza", desc: "La base de todo. Probá antes de pagar." },
                  { title: "Calidad", desc: "Seleccionamos personalmente cada producto." },
                  { title: "Transparencia", desc: "Sin letra chica. Precios claros." },
                  { title: "Innovación", desc: "Siempre a la vanguardia." },
                ].map((v, i) => (
                  <div key={i} className="p-4 rounded-xl bg-dark-900/50 border border-dark-700/50">
                    <h3 className="text-primary-400 font-semibold mb-1">{v.title}</h3>
                    <p className="text-dark-400 text-sm">{v.desc}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
      <Chatbot />
      <WhatsAppButton />
      <Footer />
    </>
  );
}
