import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import FrictionSection from "./components/FrictionSection";
import UnifiedSection from "./components/UnifiedSection";
import Freelancers from "./components/Freelancers";
import Creators from "./components/Creators";
import GrowSection from "./components/GrowSection";
import Perks from "./components/Perks";
import ActionSection from "./components/ActionSection";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        <HeroSection />
        <FrictionSection />
        <UnifiedSection />
        <Freelancers />
        <Creators />
        <GrowSection />
        <Perks />
        <ActionSection />
      </main>

      <Footer />
    </div>
  );
}
