"use client";

import { motion } from "framer-motion";
import { AnimatedCounter } from "@/components/ui/animated-counter";

const stats = [
  { end: 500, suffix: "+", label: "Mascotas atendidas" },
  { end: 5,   suffix: "+", label: "Años de experiencia" },
  { end: 98,  suffix: "%", label: "Clientes satisfechos" },
];

export default function StatsBar() {
  return (
    <section className="bg-[#14532D] py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-3 divide-x divide-white/20">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              className="flex flex-col items-center gap-1 px-6"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
            >
              <div className="flex items-end text-white">
                <AnimatedCounter
                  end={s.end}
                  suffix={s.suffix}
                  className="text-white text-4xl md:text-5xl"
                />
              </div>
              <span className="text-green-200 text-sm md:text-base text-center font-medium">
                {s.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
