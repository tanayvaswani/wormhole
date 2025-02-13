import FeaturesSection from "@/components/sections/features";
import HeroSection from "@/components/sections/hero";
import Navbar from "@/components/sections/navbar";

const HomePage = () => {
  return (
    <div className="w-full flex flex-col items-center justify-center gap-8 md:gap-12 py-24 md:py-36 px-6 md:px-0 md:mx-auto md:max-w-screen-lg">
      <Navbar />
      <HeroSection />
      {/* <PoweredBySection */}
      <FeaturesSection />
      {/* <TutorialSection /> */}
      {/* <CTASection /> */}
    </div>
  );
};

export default HomePage;
