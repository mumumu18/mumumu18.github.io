import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import NarrativeSection from "@/components/NarrativeSection";
import RolesSection from "@/components/RolesSection";
import CharacterSection from "@/components/CharacterSection";
import FeatureCards from "@/components/FeatureCards";
import BaseSection from "@/components/BaseSection";
import VehicleStoreSection from "@/components/VehicleStoreSection";
import JoinCTA from "@/components/JoinCTA";
import FooterSection from "@/components/FooterSection";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <NarrativeSection />
      <RolesSection />
      <CharacterSection />
      <FeatureCards />
      <BaseSection />
      <VehicleStoreSection />
      <JoinCTA />
      <FooterSection />
    </div>
  );
};

export default Index;
