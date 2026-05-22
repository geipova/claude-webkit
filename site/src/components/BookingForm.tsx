"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { CalendarDays, CheckCircle } from "lucide-react";
import { PixarDog } from "./PetIllustrations";

export default function BookingForm() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ nombre: "", correo: "", telefono: "", servicio: "", mensaje: "" });

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <section id="reservar" className="py-20 md:py-28 bg-gradient-to-br from-[#F0FDF4] to-[#E0F2FE]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">

          {/* Left: text + illustration */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-4xl md:text-5xl font-fredoka font-semibold text-[#134E4A] mb-4">
              Agenda tu cita
            </h2>
            <p className="text-[#4a7c6e] text-lg mb-8 leading-relaxed">
              Deja tus datos y nos ponemos en contacto contigo para confirmar
              el horario. Fácil, rápido, sin complicaciones.
            </p>
            <div className="flex flex-col gap-3 text-[#4a7c6e]">
              {[
                "Confirmación por WhatsApp o correo",
                "Sin cobros anticipados",
                "Podemos reagendar si lo necesitas",
              ].map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <CheckCircle size={18} className="text-[#16A34A] shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
            <div className="mt-10 w-52 mx-auto md:mx-0">
              <PixarDog />
            </div>
          </motion.div>

          {/* Right: form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            {submitted ? (
              <div className="bg-white rounded-3xl p-10 shadow-lg text-center">
                <CheckCircle size={56} className="text-[#16A34A] mx-auto mb-4" />
                <h3 className="text-2xl font-fredoka font-semibold text-[#134E4A] mb-2">
                  ¡Reserva recibida!
                </h3>
                <p className="text-[#4a7c6e]">
                  Te contactamos pronto para confirmar tu cita. ¡Gracias por confiar en Las Pulgitas!
                </p>
                <Button
                  onClick={() => setSubmitted(false)}
                  variant="outline"
                  className="mt-6 border-[#16A34A] text-[#16A34A] rounded-full"
                >
                  Agendar otra cita
                </Button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="bg-white rounded-3xl p-8 shadow-lg flex flex-col gap-5"
              >
                <div className="flex items-center gap-2 mb-2">
                  <CalendarDays className="text-[#16A34A]" size={22} />
                  <h3 className="text-xl font-fredoka font-semibold text-[#134E4A]">
                    Formulario de reservación
                  </h3>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="nombre" className="text-sm font-semibold text-[#134E4A]">
                    Nombre completo <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="nombre"
                    name="nombre"
                    type="text"
                    required
                    value={form.nombre}
                    onChange={handleChange}
                    placeholder="Tu nombre"
                    className="border border-green-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#16A34A] bg-[#F0FDF4] placeholder:text-gray-400"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="correo" className="text-sm font-semibold text-[#134E4A]">
                    Correo electrónico <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="correo"
                    name="correo"
                    type="email"
                    required
                    value={form.correo}
                    onChange={handleChange}
                    placeholder="tucorreo@ejemplo.com"
                    className="border border-green-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#16A34A] bg-[#F0FDF4] placeholder:text-gray-400"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="telefono" className="text-sm font-semibold text-[#134E4A]">
                    Número de teléfono <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="telefono"
                    name="telefono"
                    type="tel"
                    required
                    value={form.telefono}
                    onChange={handleChange}
                    placeholder="+52 55 1234 5678"
                    className="border border-green-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#16A34A] bg-[#F0FDF4] placeholder:text-gray-400"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="servicio" className="text-sm font-semibold text-[#134E4A]">
                    Servicio
                  </label>
                  <select
                    id="servicio"
                    name="servicio"
                    value={form.servicio}
                    onChange={handleChange}
                    className="border border-green-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#16A34A] bg-[#F0FDF4] text-gray-700"
                  >
                    <option value="">Selecciona un servicio</option>
                    <option>Atención veterinaria general</option>
                    <option>Cuidado estético</option>
                    <option>Procedimiento quirúrgico</option>
                    <option>Emergencia</option>
                    <option>Otro</option>
                  </select>
                </div>

                <Button
                  type="submit"
                  className="bg-[#14532D] hover:bg-[#16A34A] text-white rounded-full py-6 text-base font-semibold transition-all duration-200 hover:scale-[1.02] shadow-md"
                >
                  Enviar reservación
                </Button>

                <p className="text-xs text-center text-gray-400">
                  Solo mostramos los datos en pantalla — es una reservación de muestra.
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
