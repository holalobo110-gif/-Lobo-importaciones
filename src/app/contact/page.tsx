"use client";
import { motion } from "framer-motion";
import { FaWhatsapp, FaInstagram, FaFacebook } from "react-icons/fa";
import { HiMail, HiPhone, HiLocationMarker, HiClock } from "react-icons/hi";
import Scene3D from "@/components/three/Scene3D";
import Navbar from "@/components/Navbar";
import WhatsAppButton from "@/components/WhatsAppButton";
import Chatbot from "@/components/Chatbot";
import Footer from "@/components/Footer";

export default function ContactPage() {
  return (
    <>
      <Scene3D />
      <Navbar />
      <div className="relative z-10 min-h-screen pt-28 pb-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
            <span className="text-primary-400 text-sm font-medium uppercase tracking-wider">Contacto</span>
            <h1 className="text-3xl sm:text-5xl font-bold text-white mt-2">Estamos para Ayudarte</h1>
            <p className="text-dark-400 mt-3">No dudes en contactarnos ante cualquier consulta.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              <div className="p-6 rounded-2xl bg-dark-800/30 border border-dark-700/50">
                <h2 className="text-xl font-bold text-white mb-6">Información de Contacto</h2>
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-green-500/10 flex items-center justify-center">
                      <FaWhatsapp className="w-5 h-5 text-green-400" />
                    </div>
                    <div>
                      <p className="text-dark-400 text-xs">WhatsApp</p>
                      <a href="https://wa.me/543815436330" className="text-white hover:text-primary-400 transition-colors">
                        381 543-6330
                      </a>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary-500/10 flex items-center justify-center">
                      <HiMail className="w-5 h-5 text-primary-400" />
                    </div>
                    <div>
                      <p className="text-dark-400 text-xs">Email</p>
                      <span className="text-white">info@neximport.com</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-accent-500/10 flex items-center justify-center">
                      <HiLocationMarker className="w-5 h-5 text-accent-400" />
                    </div>
                    <div>
                      <p className="text-dark-400 text-xs">Ubicación</p>
                      <span className="text-white">San Miguel de Tucumán, Argentina</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-yellow-500/10 flex items-center justify-center">
                      <HiClock className="w-5 h-5 text-yellow-400" />
                    </div>
                    <div>
                      <p className="text-dark-400 text-xs">Horarios</p>
                      <span className="text-white">Lun-Vie 9:00-19:00 | Sáb 10:00-14:00</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-dark-800/30 border border-dark-700/50">
                <h2 className="text-xl font-bold text-white mb-4">Seguinos en Redes</h2>
                <div className="flex gap-3">
                  <a
                    href="https://wa.me/543815436330"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-xl bg-dark-800 border border-dark-700 flex items-center justify-center text-green-400 hover:border-green-500/50 transition-all"
                  >
                    <FaWhatsapp className="w-5 h-5" />
                  </a>
                  <a
                    href="#"
                    className="w-12 h-12 rounded-xl bg-dark-800 border border-dark-700 flex items-center justify-center text-pink-400 hover:border-pink-500/50 transition-all"
                  >
                    <FaInstagram className="w-5 h-5" />
                  </a>
                  <a
                    href="#"
                    className="w-12 h-12 rounded-xl bg-dark-800 border border-dark-700 flex items-center justify-center text-blue-400 hover:border-blue-500/50 transition-all"
                  >
                    <FaFacebook className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="p-6 rounded-2xl bg-dark-800/30 border border-dark-700/50"
            >
              <h2 className="text-xl font-bold text-white mb-6">Enviános un Mensaje</h2>
              <form className="space-y-4">
                <div>
                  <input
                    type="text"
                    placeholder="Tu nombre"
                    className="w-full px-4 py-3 bg-dark-800 border border-dark-700 rounded-xl text-white placeholder-dark-500 outline-none focus:border-primary-500 transition-colors"
                  />
                </div>
                <div>
                  <input
                    type="email"
                    placeholder="Tu email"
                    className="w-full px-4 py-3 bg-dark-800 border border-dark-700 rounded-xl text-white placeholder-dark-500 outline-none focus:border-primary-500 transition-colors"
                  />
                </div>
                <div>
                  <textarea
                    rows={4}
                    placeholder="Tu mensaje"
                    className="w-full px-4 py-3 bg-dark-800 border border-dark-700 rounded-xl text-white placeholder-dark-500 outline-none focus:border-primary-500 transition-colors resize-none"
                  />
                </div>
                <button
                  type="button"
                  className="w-full px-6 py-3 bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-500 hover:to-primary-600 text-white rounded-xl font-medium transition-all"
                >
                  Enviar Mensaje
                </button>
              </form>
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
