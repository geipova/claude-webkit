"use client";

import { motion } from "framer-motion";
import { AlertCircle, Scissors, Stethoscope, Heart } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const services = [
  {
    icon: AlertCircle,
    title: "Emergencias 24/7",
    description:
      "Tu mascota no puede esperar. Estamos disponibles a cualquier hora, cualquier día. Si hay una urgencia, llámanos — respondemos.",
    color: "bg-red-50",
    iconColor: "text-red-500",
    borderColor: "border-red-100",
  },
  {
    icon: Scissors,
    title: "Cuidado Estético",
    description:
      "Baño, corte, uñas y limpieza de oídos. Tu perro o gato sale de aquí oliendo bien y viéndose mejor.",
    color: "bg-sky-50",
    iconColor: "text-[#0EA5E9]",
    borderColor: "border-sky-100",
  },
  {
    icon: Heart,
    title: "Procedimientos Quirúrgicos",
    description:
      "Desde esterilizaciones hasta cirugías más complejas. Contamos con quirófano equipado y equipo veterinario con experiencia.",
    color: "bg-purple-50",
    iconColor: "text-purple-500",
    borderColor: "border-purple-100",
  },
  {
    icon: Stethoscope,
    title: "Atención Veterinaria",
    description:
      "Consultas generales, vacunas, desparasitación y revisiones anuales. Conocemos a tu mascota por su nombre.",
    color: "bg-green-50",
    iconColor: "text-[#16A34A]",
    borderColor: "border-green-100",
  },
];

export default function Services() {
  return (
    <section id="servicios" className="py-20 md:py-28 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-4xl md:text-5xl font-fredoka font-semibold text-[#134E4A] mb-4">
            Lo que hacemos
          </h2>
          <p className="text-[#4a7c6e] text-lg max-w-xl mx-auto">
            Atención completa para perros y gatos. Desde la revisión de rutina
            hasta la emergencia de medianoche.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
            >
              <Card
                className={`h-full border-2 ${s.borderColor} ${s.color} hover:shadow-lg transition-shadow duration-300 rounded-2xl`}
              >
                <CardContent className="p-6 flex flex-col gap-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center bg-white shadow-sm`}>
                    <s.icon className={`${s.iconColor} w-6 h-6`} />
                  </div>
                  <h3 className="text-xl font-fredoka font-semibold text-[#134E4A]">
                    {s.title}
                  </h3>
                  <p className="text-[#4a7c6e] text-sm leading-relaxed">
                    {s.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
