"use client";

import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "¿Atienden emergencias de noche?",
    a: "Sí. Estamos disponibles las 24 horas, los 7 días de la semana. Si tu mascota tiene una urgencia a las 3am, llámanos — alguien responde.",
  },
  {
    q: "¿Necesito cita para una consulta general?",
    a: "Para consultas generales recomendamos agendar con anticipación, aunque hacemos lo posible por atender el mismo día. Para emergencias no necesitas cita.",
  },
  {
    q: "¿Qué incluye el servicio de estética?",
    a: "Baño, secado, corte (según la raza), limpieza de oídos, corte de uñas y cepillado. Puedes agregar perfume o moñitos sin costo extra.",
  },
  {
    q: "¿Mi gato puede venir al consultorio aunque sea nervioso?",
    a: "Por supuesto. Tenemos áreas separadas para gatos y perros para reducir el estrés. Manejamos a los pacientes nerviosos con calma y sin apresurarlos.",
  },
  {
    q: "¿Hacen cirugías de esterilización?",
    a: "Sí, es uno de nuestros procedimientos más frecuentes. Incluye valoración prequirúrgica, la cirugía y seguimiento postoperatorio.",
  },
  {
    q: "¿Cómo puedo agendar una cita?",
    a: "Puedes llenar el formulario en esta página, escribirnos por WhatsApp o llamarnos directamente. Te confirmamos en menos de 24 horas.",
  },
];

export default function FAQ() {
  return (
    <section id="faq" className="py-20 md:py-28 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-4xl md:text-5xl font-fredoka font-semibold text-[#134E4A] mb-4">
            Preguntas frecuentes
          </h2>
          <p className="text-[#4a7c6e] text-lg">
            Lo que más nos preguntan. Si no encuentras tu respuesta, escríbenos por WhatsApp.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <Accordion className="flex flex-col gap-3">
            {faqs.map((faq, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="border border-green-100 rounded-2xl px-6 bg-[#F0FDF4] data-[state=open]:bg-white data-[state=open]:shadow-md transition-all"
              >
                <AccordionTrigger className="text-[#134E4A] font-fredoka font-medium text-base text-left hover:no-underline py-5">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-[#4a7c6e] text-sm leading-relaxed pb-5">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
