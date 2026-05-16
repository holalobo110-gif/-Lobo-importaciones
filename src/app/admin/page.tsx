"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { useAdmin } from "@/context/AdminContext";
import toast from "react-hot-toast";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const { login, user } = useAdmin();
  const router = useRouter();

  if (user) {
    router.push("/admin/dashboard");
    return null;
  }

  const handleLogin = async () => {
    if (!email || !password) {
      toast.error("Completá todos los campos");
      return;
    }
    setLoading(true);
    try {
      await login(email, password);
      toast.success("Bienvenido al panel");
      router.push("/admin/dashboard");
    } catch (e: any) {
      toast.error(e?.message || "Error al iniciar sesión");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-dark-950 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md p-8 rounded-2xl bg-dark-900 border border-dark-800"
      >
        <div className="text-center mb-8">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white font-bold text-2xl mb-4">
            L
          </div>
          <h1 className="text-2xl font-bold text-white">Panel Admin - Lobo Importaciones</h1>
          <p className="text-dark-400 text-sm mt-1">Usuario: alobo8089@gmail.com</p>
        </div>

        <div className="space-y-4">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            className="w-full px-4 py-3 bg-dark-800 border border-dark-700 rounded-xl text-white placeholder-dark-500 outline-none focus:border-primary-500 transition-colors"
          />
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleLogin()}
            placeholder="Contraseña"
            className="w-full px-4 py-3 bg-dark-800 border border-dark-700 rounded-xl text-white placeholder-dark-500 outline-none focus:border-primary-500 transition-colors"
          />
          <button
            onClick={handleLogin}
            disabled={loading}
            className="w-full px-6 py-3 bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-500 hover:to-primary-600 text-white rounded-xl font-medium transition-all disabled:opacity-50"
          >
            {loading ? "Ingresando..." : "Ingresar"}
          </button>
        </div>
      </motion.div>
    </div>
  );
}
