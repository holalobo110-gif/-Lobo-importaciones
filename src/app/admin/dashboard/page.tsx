"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import Link from "next/link";
import { HiPlus, HiCube, HiShoppingCart, HiTag, HiExclamationCircle, HiLogout } from "react-icons/hi";
import { useAdmin } from "@/context/AdminContext";

export default function AdminDashboard() {
  const { user, loading, logout, products } = useAdmin();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) router.push("/admin");
  }, [user, loading, router]);

  if (loading || !user) return null;

  const stats = [
    { icon: HiCube, label: "Total Productos", value: products.length, color: "text-primary-400" },
    { icon: HiShoppingCart, label: "En Stock", value: products.filter((p) => p.stock > 0).length, color: "text-green-400" },
    { icon: HiTag, label: "En Oferta", value: products.filter((p) => p.onSale).length, color: "text-red-400" },
    { icon: HiExclamationCircle, label: "Agotados", value: products.filter((p) => p.stock === 0).length, color: "text-yellow-400" },
  ];

  return (
    <div className="min-h-screen bg-dark-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-white">Panel de Administración</h1>
            <p className="text-dark-400 text-sm">Gestioná tus productos</p>
          </div>
          <div className="flex items-center gap-4">
            <Link
              href="/admin/products/new"
              className="px-4 py-2 bg-primary-600 hover:bg-primary-500 text-white rounded-xl flex items-center gap-2 text-sm transition-all"
            >
              <HiPlus className="w-4 h-4" /> Nuevo Producto
            </Link>
            <button
              onClick={() => { logout(); router.push("/admin"); }}
              className="p-2 text-dark-400 hover:text-red-400 transition-colors"
            >
              <HiLogout className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="p-4 rounded-xl bg-dark-800/50 border border-dark-700/50"
            >
              <stat.icon className={`w-8 h-8 ${stat.color} mb-2`} />
              <p className="text-2xl font-bold text-white">{stat.value}</p>
              <p className="text-dark-400 text-xs">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        <div className="bg-dark-800/30 border border-dark-700/50 rounded-2xl overflow-hidden">
          <div className="p-4 border-b border-dark-800">
            <h2 className="text-lg font-semibold text-white">Productos</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-dark-800">
                  <th className="text-left p-4 text-dark-400 font-medium">Producto</th>
                  <th className="text-left p-4 text-dark-400 font-medium">Categoría</th>
                  <th className="text-left p-4 text-dark-400 font-medium">Precio</th>
                  <th className="text-left p-4 text-dark-400 font-medium">Stock</th>
                  <th className="text-left p-4 text-dark-400 font-medium">Oferta</th>
                  <th className="text-left p-4 text-dark-400 font-medium">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {products.map((p) => (
                  <tr key={p.id} className="border-b border-dark-800/50 hover:bg-dark-800/30 transition-colors">
                    <td className="p-4 text-white">{p.name}</td>
                    <td className="p-4 text-dark-400">{p.category}</td>
                    <td className="p-4 text-primary-400">${p.price.toLocaleString()}</td>
                    <td className="p-4">
                      <span className={`${p.stock > 0 ? "text-green-400" : "text-red-400"}`}>
                        {p.stock > 0 ? p.stock : "Agotado"}
                      </span>
                    </td>
                    <td className="p-4">
                      {p.onSale ? (
                        <span className="px-2 py-0.5 bg-red-500/20 text-red-400 text-xs rounded-lg">Oferta</span>
                      ) : (
                        <span className="text-dark-500">-</span>
                      )}
                    </td>
                    <td className="p-4">
                      <div className="flex gap-2">
                        <Link
                          href={`/admin/products/edit?id=${p.id}`}
                          className="px-3 py-1.5 bg-primary-600/20 text-primary-400 text-xs rounded-lg hover:bg-primary-600/30 transition-all"
                        >
                          Editar
                        </Link>
                        <button className="px-3 py-1.5 bg-red-600/20 text-red-400 text-xs rounded-lg hover:bg-red-600/30 transition-all">
                          Eliminar
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
