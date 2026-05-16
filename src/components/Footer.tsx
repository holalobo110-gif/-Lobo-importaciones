"use client";
import Link from "next/link";
import { FaWhatsapp, FaInstagram, FaFacebook, FaTiktok } from "react-icons/fa";
import { HiMail, HiPhone, HiLocationMarker } from "react-icons/hi";

export default function Footer() {
  return (
    <footer className="relative bg-dark-900 border-t border-dark-800/50 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary-950/5 to-transparent pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white font-bold">
                N
              </div>
              <div>
                <span className="text-lg font-bold bg-gradient-to-r from-primary-400 to-accent-400 bg-clip-text text-transparent">
                  Lobo Importaciones
                </span>
                <p className="text-[10px] text-dark-500">calidad, confianza, compromiso</p>
              </div>
            </div>
            <p className="text-dark-400 text-sm leading-relaxed">
              Importamos y distribuimos herramientas, tecnología, accesorios electrónicos 
              y productos innovadores de todo el mundo. Probá antes de comprar.
            </p>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Navegación</h3>
            <ul className="space-y-2">
              {["Inicio", "Productos", "Cómo Comprar", "Nosotros", "FAQ", "Contacto"].map((item) => (
                <li key={item}>
                  <Link
                    href={`/${item === "Inicio" ? "" : item.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(" ", "-")}`}
                    className="text-dark-400 hover:text-primary-400 text-sm transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Contacto</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-dark-400 text-sm">
                <FaWhatsapp className="w-4 h-4 text-green-400" />
                <a href="https://wa.me/543815436330" className="hover:text-primary-400 transition-colors">
                  381 543-6330
                </a>
              </li>
              <li className="flex items-center gap-2 text-dark-400 text-sm">
                <HiMail className="w-4 h-4 text-primary-400" />
                <span>info@neximport.com</span>
              </li>
              <li className="flex items-center gap-2 text-dark-400 text-sm">
                <HiLocationMarker className="w-4 h-4 text-accent-400" />
                <span>San Miguel de Tucumán, Argentina</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Seguinos</h3>
            <div className="flex gap-3 mb-6">
              {[
                { icon: FaWhatsapp, href: "https://wa.me/543815436330", color: "hover:text-green-400" },
                { icon: FaInstagram, href: "#", color: "hover:text-pink-400" },
                { icon: FaFacebook, href: "#", color: "hover:text-blue-400" },
                { icon: FaTiktok, href: "#", color: "hover:text-white" },
              ].map(({ icon: Icon, href, color }, i) => (
                <a
                  key={i}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-10 h-10 rounded-xl bg-dark-800 border border-dark-700 flex items-center justify-center text-dark-400 ${color} transition-all hover:border-primary-500/50`}
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
            <p className="text-dark-500 text-xs leading-relaxed">
              ⏰ Atención: Lun-Vie 9:00-19:00<br />
              Sábados 10:00-14:00
            </p>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-dark-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-dark-500 text-xs">
            © {new Date().getFullYear()} Lobo Importaciones. Todos los derechos reservados.
          </p>
          <p className="text-dark-500 text-xs">
            Hecho con ❤️ en Tucumán, Argentina
          </p>
        </div>
      </div>
    </footer>
  );
}
