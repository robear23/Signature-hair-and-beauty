import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import VibeSection from "@/components/VibeSection";
import ServicesSection from "@/components/ServicesSection";
import TeamSection from "@/components/TeamSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="flex flex-col min-h-screen">
      <Navbar />
      <HeroSection />
      <VibeSection />
      <TeamSection />
      <ServicesSection />
      <Footer />
      
      {/* Sticky Book Now Button (Mobile Only since Desktop has it in Nav) */}
      <div className="md:hidden fixed bottom-6 left-0 w-full px-6 z-40 flex justify-center pointer-events-none">
        <a 
          href="#book" 
          className="bg-primary text-primary-foreground px-8 py-4 rounded-full text-lg font-medium shadow-xl pointer-events-auto hover:scale-105 active:scale-95 transition-transform w-full max-w-sm text-center"
        >
          Book Appointment
        </a>
      </div>
    </main>
  );
}
