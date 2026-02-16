import Navbar from "../components/Navbar.jsx";
import HeroSection from "../components/HeroSection.jsx";
import AboutIntro from "../components/AboutIntro.jsx";
import BackgroundSection from "../components/BackgroundSection.jsx";
import Specialties from "../components/Specialties.jsx";
import ChallengesSection from "../components/ChallengesSection.jsx";
import BioSection from "../components/BioSection.jsx";
import FaqSection from "../components/FaqSection.jsx";
import ProfessionalBackground from "../components/ProfessionalBackground.jsx";
import CtaFooter from "../components/CtaFooter.jsx";
import Footer from "../components/Footer.jsx";



export default function Index() {
  return (
    <div className="bg-[#FAF8F5] text-[#1C1C1C]">
      <Navbar />
      <HeroSection />
      <AboutIntro />
      <BackgroundSection />
      <Specialties />
      <ChallengesSection />
      <BioSection />
      <FaqSection />
      <ProfessionalBackground />
      <CtaFooter />
      <Footer />

    </div>
   
  );
}
