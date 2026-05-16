"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { HiArrowRight, HiShieldCheck, HiTruck, HiCreditCard, HiCube } from "react-icons/hi";
import Scene3D from "@/components/three/Scene3D";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProductCard from "@/components/ProductCard";
import WhatsAppButton from "@/components/WhatsAppButton";
import Chatbot from "@/components/Chatbot";
import Footer from "@/components/Footer";
import { useAdmin } from "@/context/AdminContext";

export default function Home() {
  const { products } = useAdmin();
  const featured = products.filter((p) => p.featured).slice(0, 4);

  return (
    <>
      <Scene3D />
      <Navbar />
      <Hero />

      <section className="relative z-10 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-primary-400 text-sm font-medium uppercase tracking-wider">
              Por qué elegirnos
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2">
              Tu tienda de confianza
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: HiShieldCheck,
                title: "Probá antes de pagar",
                desc: "Recibí el producto, probalo y recién ahí concretá la compra.",
              },
              {
                icon: HiTruck,
                title: "Envíos a todo el país",
                desc: "Llegamos a cualquier punto de Argentina. También tenemos punto de encuentro.",
              },
              {
                icon: HiCreditCard,
                title: "Pago flexible",
                desc: "Transferencia bancaria o efectivo. Sin tarjeta, sin complicaciones.",
              },
              {
                icon: HiCube,
                title: "Importación directa",
                desc: "Productos seleccionados de los mejores fabricantes del mundo.",
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-6 rounded-2xl bg-dark-800/30 backdrop-blur-sm border border-dark-700/50 hover:border-primary-500/30 transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-primary-500/10 flex items-center justify-center mb-4 group-hover:bg-primary-500/20 transition-all">
                  <item.icon className="w-6 h-6 text-primary-400" />
                </div>
                <h3 className="text-white font-semibold mb-2">{item.title}</h3>
                <p className="text-dark-400 text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {featured.length > 0 && (
        <section className="relative z-10 py-20 bg-dark-900/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-end justify-between mb-12"
            >
              <div>
                <span className="text-primary-400 text-sm font-medium uppercase tracking-wider">Destacados</span>
                <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2">Productos Destacados</h2>
              </div>
              <Link
                href="/products"
                className="hidden sm:flex items-center gap-2 text-primary-400 hover:text-primary-300 transition-colors text-sm"
              >
                Ver todos <HiArrowRight />
              </Link>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featured.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            <div className="text-center mt-8 sm:hidden">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 text-primary-400 hover:text-primary-300 transition-colors text-sm"
              >
                Ver todos los productos <HiArrowRight />
              </Link>
            </div>
          </div>
        </section>
      )}

      <section className="relative z-10 py-20" id="about">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-primary-400 text-sm font-medium uppercase tracking-wider">
                Sobre Nosotros
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2 mb-6">
                Lobo Importaciones: Tu puente con la{" "}
                <span className="bg-gradient-to-r from-primary-400 to-accent-400 bg-clip-text text-transparent">
                  innovación global
                </span>
              </h2>
              <div className="space-y-4 text-dark-300">
                <p>
                  Somos una empresa dedicada a la importación y distribución de herramientas, 
                  tecnología, accesorios electrónicos y productos innovadores de todo el mundo.
                </p>
                <p>
                  Nuestra misión es acercarte lo mejor del mercado global con la confianza de 
                  que podés probar cada producto antes de comprarlo. Creemos en la transparencia 
                  y la satisfacción del cliente como pilares fundamentales.
                </p>
                <p>
                  Trabajamos con envíos a todo el país y también ofrecemos punto de encuentro 
                  para quienes prefieren retirar personalmente.
                </p>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-4"
            >
              {[
                { val: "500+", label: "Productos" },
                { val: "50+", label: "Marcas" },
                { val: "1000+", label: "Clientes" },
                { val: "99%", label: "Satisfacción" },
              ].map((s, i) => (
                <div
                  key={i}
                  className="p-6 rounded-2xl bg-dark-800/40 border border-dark-700/50 text-center"
                >
                  <p className="text-3xl font-bold bg-gradient-to-r from-primary-400 to-accent-400 bg-clip-text text-transparent">
                    {s.val}
                  </p>
                  <p className="text-dark-400 text-sm mt-1">{s.label}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      <section className="relative z-10 py-20 bg-dark-900/30" id="how-to-buy">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-primary-400 text-sm font-medium uppercase tracking-wider">Guía</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2">Cómo Comprar</h2>
            <p className="text-dark-400 mt-3">Comprar en Lobo Importaciones es fácil y seguro. Seguí estos pasos:</p>
          </motion.div>

          <div className="space-y-6">
            {[
              { step: "01", title: "Explorá", desc: "Navegá nuestro catálogo y encontrá los productos que necesitás. Usá los filtros por categoría para facilitar la búsqueda." },
              { step: "02", title: "Agregá al carrito", desc: "Seleccioná los productos que te interesen y agregalos a tu carrito de compras." },
              { step: "03", title: "Pedí por WhatsApp", desc: "Cuando estés listo, hacé clic en 'Pedir por WhatsApp' y recibirás un mensaje automático con tu pedido." },
              { step: "04", title: "Recibí y probá", desc: "Recibí el producto en tu domicilio o en el punto de encuentro. Tenés tiempo para probarlo." },
              { step: "05", title: "Pagá", desc: "Si todo está bien, recién ahí realizás el pago. Transferencia bancaria o efectivo." },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex gap-6 p-6 rounded-2xl bg-dark-800/30 border border-dark-700/50 hover:border-primary-500/30 transition-all"
              >
                <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-primary-500/10 flex items-center justify-center">
                  <span className="text-xl font-bold text-primary-400">{item.step}</span>
                </div>
                <div>
                  <h3 className="text-white font-semibold text-lg mb-1">{item.title}</h3>
                  <p className="text-dark-400 text-sm">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-12 p-6 rounded-2xl bg-primary-500/5 border border-primary-500/20"
          >
            <p className="text-primary-300 text-sm text-center">
              ✅ El cliente puede probar el producto antes de concretar la compra.
            </p>
          </motion.div>
        </div>
      </section>

      <Chatbot />
      <WhatsAppButton />
      <Footer />
    </>
  );
}
