"use client";
import { motion } from "framer-motion";
import { HiShoppingCart, HiStar } from "react-icons/hi";
import { useCart } from "@/context/CartContext";
import toast from "react-hot-toast";
import type { Product } from "@/data/products";

export default function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();

  const price = product.onSale ? product.salePrice ?? product.price : product.price;
  const hasDiscount = product.onSale && product.salePrice && product.salePrice < product.price;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -5 }}
      className="group relative bg-dark-800/40 backdrop-blur-sm border border-dark-700/50 rounded-2xl overflow-hidden hover:border-primary-500/50 transition-all duration-300"
    >
      <div className="relative h-48 sm:h-56 overflow-hidden">
        {product.images[0] ? (
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-primary-900/30 to-dark-800 flex items-center justify-center">
            <HiStar className="w-12 h-12 text-dark-600" />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-dark-900/80 via-transparent to-transparent" />

        {product.onSale && (
          <span className="absolute top-3 left-3 px-2.5 py-1 bg-gradient-to-r from-red-500 to-red-600 text-white text-xs font-bold rounded-lg">
            OFERTA
          </span>
        )}
        {product.stock === 0 && (
          <span className="absolute top-3 right-3 px-2.5 py-1 bg-dark-900/90 text-dark-300 text-xs font-bold rounded-lg border border-dark-600">
            AGOTADO
          </span>
        )}

        {hasDiscount && (
          <span className="absolute top-3 right-3 px-2 py-0.5 bg-green-500/20 text-green-400 text-[10px] rounded-lg border border-green-500/30">
            -{Math.round(((product.price - price) / product.price) * 100)}%
          </span>
        )}
      </div>

      <div className="p-4 space-y-3">
        <span className="text-[10px] uppercase tracking-wider text-primary-400 font-medium">
          {product.category}
        </span>
        <h3 className="text-white font-semibold line-clamp-1">{product.name}</h3>
        <p className="text-dark-400 text-xs line-clamp-2">{product.description}</p>

        <div className="flex items-center gap-2">
          {hasDiscount ? (
            <>
              <span className="text-lg font-bold text-primary-400">${price.toLocaleString()}</span>
              <span className="text-sm text-dark-500 line-through">${product.price.toLocaleString()}</span>
            </>
          ) : (
            <span className="text-lg font-bold text-white">${price.toLocaleString()}</span>
          )}
        </div>

        <div className="flex items-center justify-between pt-2">
          <span
            className={`text-xs ${product.stock > 0 ? "text-green-400" : "text-red-400"}`}
          >
            {product.stock > 0 ? `${product.stock} en stock` : "Agotado"}
          </span>
          <button
            onClick={() => {
              addItem(product);
              toast.success(`${product.name} agregado al carrito`);
            }}
            disabled={product.stock === 0}
            className="px-4 py-2 bg-primary-600 hover:bg-primary-500 disabled:bg-dark-700 disabled:cursor-not-allowed text-white text-sm rounded-xl flex items-center gap-2 transition-all"
          >
            <HiShoppingCart className="w-4 h-4" />
            Agregar
          </button>
        </div>
      </div>
    </motion.div>
  );
}
