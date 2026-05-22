"use client";

import { useEffect, useRef, useState } from "react";
import { MotionValue, motion, useSpring, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";

const FONT_SIZE = 40;
const PADDING = 10;
const HEIGHT = FONT_SIZE + PADDING;

function SingleDigit({ mv }: { mv: MotionValue<number> }) {
  const y = useTransform(mv, (latest) => {
    const place = latest % 10;
    return Array.from({ length: 10 }, (_, i) => {
      const offset = (10 + i - place) % 10;
      return offset > 5 ? (offset - 10) * HEIGHT : offset * HEIGHT;
    });
  });

  return (
    <div style={{ height: HEIGHT }} className="relative w-[1ch] tabular-nums overflow-hidden">
      {Array.from({ length: 10 }, (_, i) => (
        <NumberSpan key={i} mv={mv} number={i} />
      ))}
    </div>
  );
}

function NumberSpan({ mv, number }: { mv: MotionValue<number>; number: number }) {
  const y = useTransform(mv, (latest) => {
    const placeValue = latest % 10;
    const offset = (10 + number - placeValue) % 10;
    return offset > 5 ? (offset - 10) * HEIGHT : offset * HEIGHT;
  });

  return (
    <motion.span
      style={{ y }}
      className="absolute inset-0 flex items-center justify-center"
    >
      {number}
    </motion.span>
  );
}

interface AnimatedCounterProps {
  end: number;
  suffix?: string;
  prefix?: string;
  className?: string;
}

export function AnimatedCounter({ end, suffix = "", prefix = "", className }: AnimatedCounterProps) {
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const spring = useSpring(0, { stiffness: 60, damping: 20 });

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          setStarted(true);
          spring.set(end);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [end, spring, started]);

  const digits = String(end).split("").map(Number);
  const places = digits.map((_, i) => Math.pow(10, digits.length - 1 - i));

  return (
    <div
      ref={ref}
      style={{ fontSize: FONT_SIZE }}
      className={cn("flex items-center overflow-hidden leading-none font-bold", className)}
    >
      {prefix && <span>{prefix}</span>}
      {places.map((place, i) => (
        <PlaceDigit key={i} place={place} spring={spring} />
      ))}
      {suffix && <span>{suffix}</span>}
    </div>
  );
}

function PlaceDigit({ place, spring }: { place: number; spring: MotionValue<number> }) {
  const rounded = useTransform(spring, (v) => Math.floor(v / place));
  const animated = useSpring(rounded, { stiffness: 60, damping: 20 });
  return <SingleDigit mv={animated} />;
}
