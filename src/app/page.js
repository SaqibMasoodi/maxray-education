import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/landing/HeroSection";
import HowItWorks from "@/components/landing/HowItWorks";
import CareerCategories from "@/components/landing/CareerCategories";
import EducationFacts from "@/components/landing/EducationFacts";
import FinalCTA from "@/components/landing/FinalCTA";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main className="bg-white">
        <HeroSection />
        <HowItWorks />
        <CareerCategories />
        <EducationFacts />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
