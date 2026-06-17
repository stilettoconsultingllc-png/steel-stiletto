import Nav from "@/components/ascendher/Nav";
import Hero from "@/components/ascendher/Hero";
import Experience from "@/components/ascendher/Experience";
import HowItWorks from "@/components/ascendher/HowItWorks";
import Pillars from "@/components/ascendher/Pillars";
import FounderNote from "@/components/ascendher/FounderNote";
import WaitlistSection from "@/components/ascendher/WaitlistSection";
import FAQ from "@/components/ascendher/FAQ";
import Footer from "@/components/ascendher/Footer";

export default function AscendherPage() {
  return (
    <main className="relative overflow-x-clip">
      <Nav />
      <Hero />
      <Experience />
      <HowItWorks />
      <Pillars />
      <FounderNote />
      <WaitlistSection />
      <FAQ />
      <Footer />
    </main>
  );
}
