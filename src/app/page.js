import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/landing/HeroSection";
import HowItWorks from "@/components/landing/HowItWorks";
import CareerCategories from "@/components/landing/CareerCategories";
import EducationFacts from "@/components/landing/EducationFacts";
import FinalCTA from "@/components/landing/FinalCTA";

export const metadata = {
  title: "MaxRay Education — Find Your Career Path After 12th",
  description:
    "Confused after 12th? MaxRay Education helps NEET, JEE, and Study Abroad aspirants find clarity through structured assessment and expert counselling. Free career assessment — start now.",
  alternates: {
    canonical: "/",
  },
};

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
