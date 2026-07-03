import HeroSection from "../components/HeroSection";
import FeaturedMusic from "../components/FeaturedMusic";
import MerchSection from "../components/MerchSection";
import SignupSection from "../components/SignupSection";
import ContactSection from "../components/ContactSection";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <main className="bg-black text-white min-h-screen flex flex-col">
      <HeroSection />
      <div className="pl-16 md:pl-20">
        <FeaturedMusic />
        <MerchSection />
        <SignupSection />
        <ContactSection />
        <Footer />
      </div>
    </main>
  );
}

