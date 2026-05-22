"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { Phone } from "lucide-react";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);

  // progress: 0 when section top hits viewport top → 1 when section bottom exits top
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // Parallax layers — different speeds create depth
  const textY      = useTransform(scrollYProgress, [0, 1], ["0px", "60px"]);   // text: slowest
  const imageY     = useTransform(scrollYProgress, [0, 1], ["0px", "110px"]);  // image: medium
  const blob1Y     = useTransform(scrollYProgress, [0, 1], ["0px", "-80px"]);  // blob top-right: goes up fast
  const blob2Y     = useTransform(scrollYProgress, [0, 1], ["0px",  "90px"]);  // blob bottom-left: falls down
  const pawTopY    = useTransform(scrollYProgress, [0, 1], ["0px", "-50px"]);
  const pawBottomY = useTransform(scrollYProgress, [0, 1], ["0px",  "60px"]);
  const opacity    = useTransform(scrollYProgress, [0, 0.8, 1], [1, 1, 0]);

  return (
    <section
      ref={ref}
      className="relative overflow-hidden pt-10 pb-16 md:pt-16 md:pb-24 bg-gradient-to-br from-[#F0FDF4] via-white to-[#E0F2FE]"
    >
      {/* Parallax blobs */}
      <motion.div
        style={{ y: blob1Y }}
        className="absolute top-10 right-10 w-64 h-64 bg-[#16A34A]/10 rounded-full blur-3xl pointer-events-none"
      />
      <motion.div
        style={{ y: blob2Y }}
        className="absolute bottom-10 left-10 w-48 h-48 bg-[#0EA5E9]/10 rounded-full blur-3xl pointer-events-none"
      />

      <motion.div style={{ opacity }} className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-10 items-center">

          {/* Text — slow layer */}
          <motion.div
            style={{ y: textY }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <span className="inline-block bg-[#0EA5E9]/15 text-[#0369a1] text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
              🏥 Emergencias 24/7 disponibles
            </span>
            <h1 className="text-5xl md:text-6xl font-fredoka font-semibold text-[#134E4A] leading-tight mb-4">
              Las Pulgitas<br />
              <span className="bg-gradient-to-r from-[#16A34A] via-[#0EA5E9] to-[#16A34A] bg-[length:200%_auto] bg-clip-text text-transparent animate-shimmer">
                que sí queremos
              </span>
            </h1>
            <p className="text-lg text-[#4a7c6e] mb-8 leading-relaxed max-w-md">
              Cuidamos a tu perro o gato como si fuera nuestro.
              Atención veterinaria general, estética y emergencias —
              todo con el cariño que tu mascota merece.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="#reservar"
                className="inline-flex items-center justify-center bg-[#14532D] hover:bg-[#16A34A] text-white rounded-full px-7 py-3.5 text-base font-semibold shadow-lg shadow-green-900/20 transition-all duration-200 hover:scale-105"
              >
                Agendar cita
              </a>
              <a
                href="tel:+525512345678"
                className="inline-flex items-center gap-2 border-2 border-[#16A34A] text-[#16A34A] hover:bg-[#16A34A] hover:text-white rounded-full px-7 py-3.5 text-base font-semibold transition-all duration-200"
              >
                <Phone size={18} />
                Llamar ahora
              </a>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-5 text-sm text-[#4a7c6e]">
              {["Perros y gatos", "Sin citas de emergencia", "Personal certificado"].map((t) => (
                <div key={t} className="flex items-center gap-1.5">
                  <span className="text-[#16A34A] font-bold text-lg">✓</span>
                  {t}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Image — faster layer (more parallax = feels closer) */}
          <motion.div
            style={{ y: imageY }}
            className="relative flex items-center justify-center"
            initial={{ opacity: 0, scale: 0.88 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
          >
            {/* Float loop stays on inner div */}
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut" }}
              className="relative w-full max-w-sm md:max-w-md"
            >
              <Image
                src="/images/vet-hero.png"
                alt="Veterinaria con perrito y gatito estilo Pixar"
                width={600}
                height={800}
                className="w-full h-auto object-contain drop-shadow-2xl"
                priority
                unoptimized
              />
            </motion.div>

            {/* Decorative paws with their own parallax */}
            <motion.span
              style={{ y: pawTopY }}
              className="absolute top-4 right-6 text-3xl opacity-60"
              animate={{ rotate: [0, 15, -10, 0], scale: [1, 1.1, 1] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            >
              🐾
            </motion.span>
            <motion.span
              style={{ y: pawBottomY }}
              className="absolute bottom-8 left-4 text-2xl opacity-40"
              animate={{ rotate: [0, -10, 10, 0] }}
              transition={{ repeat: Infinity, duration: 5, delay: 1, ease: "easeInOut" }}
            >
              🐾
            </motion.span>
          </motion.div>

        </div>
      </motion.div>
    </section>
  );
}
