"use client";
import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { HiSearch } from "react-icons/hi";
import Scene3D from "@/components/three/Scene3D";
import Navbar from "@/components/Navbar";
import ProductCard from "@/components/ProductCard";
import WhatsAppButton from "@/components/WhatsAppButton";
import Chatbot from "@/components/Chatbot";
import Footer from "@/components/Footer";
import { useAdmin } from "@/context/AdminContext";
import { categories } from "@/data/products";

export default function ProductsPage() {
  const { products } = useAdmin();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("todas");

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchesSearch =
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.description.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = category === "todas" || p.category === category;
      return matchesSearch && matchesCategory;
    });
  }, [products, search, category]);

  return (
    <>
      <Scene3D />
      <Navbar />
      <div className="relative z-10 min-h-screen pt-28 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <span className="text-primary-400 text-sm font-medium uppercase tracking-wider">Catálogo</span>
            <h1 className="text-3xl sm:text-5xl font-bold text-white mt-2">Nuestros Productos</h1>
            <p className="text-dark-400 mt-3 max-w-2xl mx-auto">
              Explorá nuestra colección de herramientas, tecnología y productos innovadores importados.
            </p>
          </motion.div>

          <div className="flex flex-col sm:flex-row gap-4 mb-10">
            <div className="relative flex-1">
              <HiSearch className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-dark-500" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Buscá productos..."
                className="w-full pl-12 pr-4 py-3 bg-dark-800/50 border border-dark-700 rounded-xl text-white placeholder-dark-500 outline-none focus:border-primary-500 transition-colors"
              />
            </div>
            <div className="flex gap-2 overflow-x-auto pb-2 sm:pb-0">
              <button
                onClick={() => setCategory("todas")}
                className={`px-4 py-3 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${
                  category === "todas"
                    ? "bg-primary-600 text-white"
                    : "bg-dark-800/50 border border-dark-700 text-dark-300 hover:border-primary-500/50"
                }`}
              >
                Todas
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setCategory(cat.id)}
                  className={`px-4 py-3 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${
                    category === cat.id
                      ? "bg-primary-600 text-white"
                      : "bg-dark-800/50 border border-dark-700 text-dark-300 hover:border-primary-500/50"
                  }`}
                >
                  {cat.icon} {cat.name}
                </button>
              ))}
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-dark-400 text-lg">No se encontraron productos</p>
              <p className="text-dark-500 text-sm mt-2">Probá con otros términos de búsqueda</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
      <Chatbot />
      <WhatsAppButton />
      <Footer />
    </>
  );
}
