import Header from "@/components/Header";
import Hero from "@/components/Hero";
import RoomsSection from "@/components/RoomsSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import { rooms } from "@/data/rooms";
import CriteriaSection from "@/components/CriteriaSection";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800">
      <Header />
      <Hero />
      <CriteriaSection />
      <RoomsSection rooms={rooms} />
      <ContactSection />
      <Footer />
    </div>
  );
}
