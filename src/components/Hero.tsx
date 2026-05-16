"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { HiArrowRight } from "react-icons/hi";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      <div className="absolute inset-0 bg-gradient-to-b from-primary-950/30 via-transparent to-dark-950 pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-500/10 border border-primary-500/20 text-primary-400 text-sm mb-8"
        >
          <span className="w-2 h-2 bg-primary-400 rounded-full animate-pulse" />
          Importación directa - Calidad Global
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-4xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6"
        >
          Innovación y Tecnología
          <br />
          <span className="bg-gradient-to-r from-primary-400 via-primary-300 to-accent-400 bg-clip-text text-transparent">
            Directo a tus manos
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-dark-300 text-lg sm:text-xl max-w-2xl mx-auto mb-10"
        >
          Importamos herramientas, tecnología, accesorios electrónicos y productos innovadores 
          de todo el mundo. Probá antes de pagar.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link
            href="/products"
            className="px-8 py-4 bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-500 hover:to-primary-600 text-white rounded-xl font-medium flex items-center gap-2 transition-all shadow-lg shadow-primary-500/25 hover:shadow-primary-500/40"
          >
            Explorar Productos
            <HiArrowRight className="w-5 h-5" />
          </Link>
          <Link
            href="/how-to-buy"
            className="px-8 py-4 border border-dark-600 hover:border-primary-500/50 text-dark-200 hover:text-white rounded-xl font-medium transition-all"
          >
            Cómo Comprar
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-3xl mx-auto"
        >
          {[
            { num: "500+", label: "Productos Importados" },
            { num: "50+", label: "Marcas Globales" },
            { num: "1000+", label: "Clientes Satisfechos" },
            { num: "24/7", label: "Soporte y Atención" },
          ].map((stat, i) => (
            <div key={i} className="p-4 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10">
              <p className="text-2xl font-bold bg-gradient-to-r from-primary-400 to-accent-400 bg-clip-text text-transparent">
                {stat.num}
              </p>
              <p className="text-xs text-dark-400 mt-1">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-dark-950 to-transparent pointer-events-none" />
    </section>
  );
}
