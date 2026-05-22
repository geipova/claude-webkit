import { FloatingHeader } from "@/components/ui/floating-header";
import ParallaxBackground from "@/components/ParallaxBackground";
import Hero from "@/components/Hero";
import StatsBar from "@/components/StatsBar";
import Services from "@/components/Services";
import BookingForm from "@/components/BookingForm";
import FAQ from "@/components/FAQ";
import Testimonials from "@/components/Testimonials";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export default function Home() {
  return (
    <>
      <ParallaxBackground />
      <FloatingHeader />
      <main>
        <Hero />
        <StatsBar />
        <Services />
        <BookingForm />
        <FAQ />
        <Testimonials />
        <Footer />
        <WhatsAppButton />
      </main>
    </>
  );
}
