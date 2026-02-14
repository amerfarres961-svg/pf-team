import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import HowToUse from "@/components/HowToUse";
import WhyChooseUs from "@/components/WhyChooseUs";
import PaymentMethods from "@/components/PaymentMethods";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <HowToUse />
      <WhyChooseUs />
      <PaymentMethods />
      <Footer />
    </div>
  );
};

export default Index;
