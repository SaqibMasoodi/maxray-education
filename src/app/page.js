import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/landing/HeroSection";
import HowItWorks from "@/components/landing/HowItWorks";
import CareerCategories from "@/components/landing/CareerCategories";
import Testimonials from "@/components/landing/Testimonials";
import FinalCTA from "@/components/landing/FinalCTA";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main className="pt-16 mesh-bg">
        <HeroSection />
        <HowItWorks />
        <CareerCategories />
        <Testimonials />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
