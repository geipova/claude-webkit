'use client';

import React from 'react';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import { MenuIcon } from 'lucide-react';
import { Sheet, SheetContent, SheetFooter } from '@/components/ui/sheet';
import { Button, buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const links = [
    { label: 'Servicios', href: '#servicios' },
    { label: 'Reservar',  href: '#reservar'  },
    { label: 'Preguntas', href: '#faq'       },
    { label: 'Reseñas',   href: '#resenas'   },
];

export function FloatingHeader() {
    const [open, setOpen] = React.useState(false);
    const [hidden, setHidden] = React.useState(false);
    const [scrolled, setScrolled] = React.useState(false);

    const { scrollY } = useScroll();

    useMotionValueEvent(scrollY, 'change', (latest) => {
        const prev = scrollY.getPrevious() ?? 0;
        setScrolled(latest > 20);
        // hide on scroll down, show on scroll up — only after passing 80px
        if (latest > 80) {
            setHidden(latest > prev);
        } else {
            setHidden(false);
        }
    });

    return (
        <motion.div
            className="px-4 pt-4 sticky top-0 z-50"
            animate={{ y: hidden ? '-120%' : '0%' }}
            transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
        >
            <header
                className={cn(
                    'mx-auto w-full max-w-4xl rounded-2xl border transition-all duration-300',
                    scrolled
                        ? 'border-green-200 shadow-xl shadow-green-900/10 bg-white/95 backdrop-blur-xl'
                        : 'border-green-100 shadow-md shadow-green-900/5 bg-white/90 backdrop-blur-lg',
                )}
            >
                <nav className="mx-auto flex items-center justify-between px-4 py-2">
                    {/* Logo */}
                    <a
                        href="#"
                        className="flex cursor-pointer items-center gap-2 rounded-xl px-2 py-1.5 hover:bg-green-50 transition-colors duration-150"
                    >
                        <motion.span
                            className="text-xl"
                            animate={{ rotate: scrolled ? [0, -10, 10, 0] : 0 }}
                            transition={{ duration: 0.4 }}
                        >
                            🐾
                        </motion.span>
                        <span className="font-fredoka font-semibold text-[#16A34A] text-lg leading-none">
                            Las Pulgitas
                        </span>
                    </a>

                    {/* Desktop links */}
                    <div className="hidden items-center gap-1 md:flex">
                        {links.map((link) => (
                            <a
                                key={link.href}
                                className={buttonVariants({ variant: 'ghost', size: 'sm' })}
                                href={link.href}
                            >
                                {link.label}
                            </a>
                        ))}
                    </div>

                    {/* CTA + mobile menu */}
                    <div className="flex items-center gap-2">
                        <motion.a
                            href="#reservar"
                            whileHover={{ scale: 1.04 }}
                            whileTap={{ scale: 0.97 }}
                            className={cn(
                                buttonVariants({ size: 'sm' }),
                                'hidden sm:inline-flex rounded-full bg-[#14532D] hover:bg-[#16A34A] text-white font-semibold transition-colors duration-200',
                            )}
                        >
                            Agendar cita
                        </motion.a>

                        <Sheet open={open} onOpenChange={setOpen}>
                            <Button
                                size="icon"
                                variant="outline"
                                onClick={() => setOpen(!open)}
                                className="md:hidden border-green-200 text-[#134E4A]"
                                aria-label="Abrir menú"
                            >
                                <MenuIcon className="size-4" />
                            </Button>

                            <SheetContent
                                className="bg-white/95 supports-[backdrop-filter]:bg-white/90 backdrop-blur-lg"
                                showClose={false}
                                side="left"
                            >
                                <div className="flex items-center gap-2 px-4 pt-6 pb-4 border-b border-green-100">
                                    <span className="text-2xl">🐾</span>
                                    <span className="font-fredoka font-semibold text-[#16A34A] text-xl">
                                        Las Pulgitas
                                    </span>
                                </div>

                                <div className="grid gap-y-1 overflow-y-auto px-4 py-4">
                                    {links.map((link) => (
                                        <a
                                            key={link.href}
                                            className={buttonVariants({
                                                variant: 'ghost',
                                                className: 'justify-start text-[#134E4A] font-medium',
                                            })}
                                            href={link.href}
                                            onClick={() => setOpen(false)}
                                        >
                                            {link.label}
                                        </a>
                                    ))}
                                </div>

                                <SheetFooter>
                                    <a
                                        href="tel:+525512345678"
                                        className={cn(buttonVariants({ variant: 'outline' }), 'border-[#16A34A] text-[#16A34A] rounded-full')}
                                        onClick={() => setOpen(false)}
                                    >
                                        Llamar ahora
                                    </a>
                                    <a
                                        href="#reservar"
                                        className={cn(buttonVariants(), 'bg-[#14532D] hover:bg-[#16A34A] text-white rounded-full')}
                                        onClick={() => setOpen(false)}
                                    >
                                        Agendar cita
                                    </a>
                                </SheetFooter>
                            </SheetContent>
                        </Sheet>
                    </div>
                </nav>
            </header>
        </motion.div>
    );
}
