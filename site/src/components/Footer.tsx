import { Separator } from "@/components/ui/separator";

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" aria-hidden="true">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

function TikTokIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" aria-hidden="true">
      <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.18 8.18 0 004.78 1.52V6.73a4.85 4.85 0 01-1.01-.04z" />
    </svg>
  );
}

const socialLinks = [
  { label: "WhatsApp", href: "https://wa.me/525512345678", Icon: WhatsAppIcon, hoverColor: "hover:bg-green-500" },
  { label: "Facebook", href: "https://facebook.com/laspulgitas", Icon: FacebookIcon, hoverColor: "hover:bg-blue-600" },
  { label: "TikTok", href: "https://tiktok.com/@laspulgitas", Icon: TikTokIcon, hoverColor: "hover:bg-gray-900" },
];

const footerLinks = [
  { label: "Servicios", href: "#servicios" },
  { label: "Reservar cita", href: "#reservar" },
  { label: "Preguntas frecuentes", href: "#faq" },
  { label: "Reseñas", href: "#resenas" },
];

export default function Footer() {
  return (
    <footer className="bg-[#134E4A] text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <div className="text-2xl font-fredoka font-semibold mb-3">🐾 Las Pulgitas</div>
            <p className="text-green-200 text-sm leading-relaxed max-w-xs">
              Clínica veterinaria para perros y gatos.
              Atención con el cuidado que tu familia merece.
            </p>
            <div className="flex gap-3 mt-5">
              {socialLinks.map(({ label, href, Icon, hoverColor }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className={`w-10 h-10 rounded-full bg-white/10 flex items-center justify-center ${hoverColor} transition-colors duration-200`}
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-fredoka font-semibold text-lg mb-4">Navegación</h4>
            <ul className="flex flex-col gap-2.5">
              {footerLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-green-200 text-sm hover:text-white transition-colors">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-fredoka font-semibold text-lg mb-4">Contacto</h4>
            <div className="flex flex-col gap-3 text-green-200 text-sm">
              <div>
                <div className="text-white font-medium">Emergencias 24/7</div>
                <a href="tel:+525512345678" className="hover:text-white transition-colors">
                  +52 55 1234 5678
                </a>
              </div>
              <div>
                <div className="text-white font-medium">WhatsApp</div>
                <a href="https://wa.me/525512345678" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                  +52 55 1234 5678
                </a>
              </div>
              <div>
                <div className="text-white font-medium">Horario general</div>
                <span>Lun–Sáb 8am–8pm (emergencias 24/7)</span>
              </div>
            </div>
          </div>
        </div>

        <Separator className="my-8 bg-white/10" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-green-300">
          <span>© {new Date().getFullYear()} Veterinario Las Pulgitas. Todos los derechos reservados.</span>
          <span>
            Built with{" "}
            <a href="https://tododeia.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors underline">
              Claude Web Builder by Tododeia
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
