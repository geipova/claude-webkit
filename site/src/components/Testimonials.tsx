"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { Marquee } from "@/components/ui/marquee";

const testimonials = [
  {
    name: "Mariana G.",
    pet: "Mamá de Luna (Labrador)",
    text: "Mi perra llegó un martes a la 1am con vómito y letargo. Los atendieron de inmediato sin hacerme esperar. Se nota que realmente les importan los animales, no solo el negocio.",
    stars: 5,
    initials: "MG",
    color: "bg-green-100 text-green-700",
  },
  {
    name: "Roberto S.",
    pet: "Papá de Mochi (Gato persa)",
    text: "Mi gato es difícil de manejar y siempre me preocupaba llevarlo al vet. Aquí lo toman con mucha paciencia. Ya no pelea tanto en las visitas.",
    stars: 5,
    initials: "RS",
    color: "bg-sky-100 text-sky-700",
  },
  {
    name: "Sofía M.",
    pet: "Dueña de Coco y Pinto (Beagles)",
    text: "Llevo a mis dos perros cada mes para baño y estética. Siempre salen perfectos y con buena onda. El precio es justo y el trato es excelente.",
    stars: 5,
    initials: "SM",
    color: "bg-purple-100 text-purple-700",
  },
  {
    name: "Carlos T.",
    pet: "Papá de Nube (Siamés)",
    text: "Excelente atención, rápida y muy profesional. Mi gato necesitaba una cirugía y todo salió perfecto. Los recomiendo sin dudarlo.",
    stars: 5,
    initials: "CT",
    color: "bg-amber-100 text-amber-700",
  },
  {
    name: "Valeria R.",
    pet: "Mamá de Thor (Akita)",
    text: "Son los únicos que han sabido manejar a Thor sin estresarlo. El personal es muy cariñoso y siempre explican todo con claridad.",
    stars: 5,
    initials: "VR",
    color: "bg-rose-100 text-rose-700",
  },
];

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} size={14} className="fill-amber-400 text-amber-400" />
      ))}
    </div>
  );
}

function TestimonialCard({ t }: { t: typeof testimonials[0] }) {
  return (
    <div className="w-80 shrink-0 rounded-2xl border border-green-100 bg-white p-6 shadow-sm flex flex-col gap-4 hover:shadow-md transition-shadow duration-300">
      <Stars count={t.stars} />
      <p className="text-[#4a7c6e] text-sm leading-relaxed flex-1">
        &ldquo;{t.text}&rdquo;
      </p>
      <div className="flex items-center gap-3 pt-2 border-t border-green-50">
        <div className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${t.color}`}>
          {t.initials}
        </div>
        <div>
          <div className="font-semibold text-[#134E4A] text-sm">{t.name}</div>
          <div className="text-xs text-[#4a7c6e]">{t.pet}</div>
        </div>
      </div>
    </div>
  );
}

export default function Testimonials() {
  const row1 = testimonials.slice(0, 3);
  const row2 = testimonials.slice(2);

  return (
    <section id="resenas" className="py-20 md:py-28 bg-gradient-to-br from-[#F0FDF4] to-white overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-4xl md:text-5xl font-fredoka font-semibold text-[#134E4A] mb-4">
            Lo que dicen las familias
          </h2>
          <p className="text-[#4a7c6e] text-lg">
            No lo decimos nosotros — lo dicen los dueños y sus mascotas.
          </p>
        </motion.div>
      </div>

      {/* Marquee rows — full width, outside the container */}
      <div className="relative">
        <div className="pointer-events-none absolute left-0 top-0 h-full w-24 bg-gradient-to-r from-[#F0FDF4] to-transparent z-10" />
        <div className="pointer-events-none absolute right-0 top-0 h-full w-24 bg-gradient-to-l from-white to-transparent z-10" />

        <Marquee pauseOnHover speed="slow" className="mb-4">
          {row1.map((t) => (
            <TestimonialCard key={t.name} t={t} />
          ))}
        </Marquee>

        <Marquee pauseOnHover speed="slow" reverse>
          {row2.map((t) => (
            <TestimonialCard key={t.name} t={t} />
          ))}
        </Marquee>
      </div>
    </section>
  );
}
