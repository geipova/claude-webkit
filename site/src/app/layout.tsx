import type { Metadata } from "next";
import { Fredoka, Nunito } from "next/font/google";
import "./globals.css";

const fredoka = Fredoka({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-fredoka",
  display: "swap",
});

const nunito = Nunito({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-nunito",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Veterinario Las Pulgitas — Las Pulgitas que sí queremos",
  description:
    "Clínica veterinaria para perros y gatos. Atención de emergencias 24/7, cuidado estético, cirugías y consultas. Tu mascota en las mejores manos.",
  keywords: ["veterinario", "clínica veterinaria", "perros", "gatos", "mascotas", "emergencias veterinarias"],
  openGraph: {
    title: "Veterinario Las Pulgitas",
    description: "Las Pulgitas que sí queremos. Atención veterinaria para perros y gatos.",
    type: "website",
    locale: "es_MX",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${fredoka.variable} ${nunito.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col" suppressHydrationWarning>{children}</body>
    </html>
  );
}
