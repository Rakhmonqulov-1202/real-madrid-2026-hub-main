import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import TrophySection from "@/components/TrophySection";
import SquadSection from "@/components/SquadSection";
import NewsSection from "@/components/NewsSection";
import MatchesSection from "@/components/MatchesSection";
import StadiumSection from "@/components/StadiumSection";
import HistorySection from "@/components/HistorySection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection />
      <TrophySection />
      <SquadSection />
      <NewsSection />
      <MatchesSection />
      <StadiumSection />
      <HistorySection />
      <Footer />
    </div>
  );
};

export default Index;
