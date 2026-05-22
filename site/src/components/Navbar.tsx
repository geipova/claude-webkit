"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { label: "Servicios", href: "#servicios" },
  { label: "Reservar", href: "#reservar" },
  { label: "Preguntas", href: "#faq" },
  { label: "Reseñas", href: "#resenas" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-sm border-b border-green-100 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <a href="#" className="flex items-center gap-2">
            <span className="text-2xl font-fredoka font-semibold text-[#16A34A]">🐾 Las Pulgitas</span>
          </a>

          <nav className="hidden md:flex items-center gap-6">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-[#134E4A] hover:text-[#16A34A] transition-colors font-medium text-sm"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#reservar"
              className="inline-flex items-center justify-center bg-[#14532D] hover:bg-[#16A34A] text-white rounded-full px-5 py-2 text-sm font-semibold transition-colors duration-200"
            >
              Agendar cita
            </a>
          </nav>

          <button
            className="md:hidden p-2 rounded-lg text-[#134E4A] hover:bg-green-50"
            onClick={() => setOpen(!open)}
            aria-label="Abrir menú"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden bg-white border-t border-green-100 px-4 py-4 flex flex-col gap-3">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-[#134E4A] font-medium py-2"
              onClick={() => setOpen(false)}
            >
              {l.label}
            </a>
          ))}
          <a
            href="#reservar"
            onClick={() => setOpen(false)}
            className="inline-flex items-center justify-center bg-[#14532D] hover:bg-[#16A34A] text-white rounded-full px-5 py-3 text-sm font-semibold transition-colors duration-200 mt-2"
          >
            Agendar cita
          </a>
        </div>
      )}
    </header>
  );
}
