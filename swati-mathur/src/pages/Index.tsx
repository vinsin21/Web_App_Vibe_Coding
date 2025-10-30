import Layout from "@/components/Layout";
import HeroSection from "@/components/sections/HeroSection";
import SocialProofSection from "@/components/sections/SocialProofSection";
import ServicesPreviewSection from "@/components/sections/ServicesPreviewSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import NewsletterSection from "@/components/sections/NewsletterSection";

const Index = () => {
  return (
    <Layout>
      <HeroSection />
      <SocialProofSection />
      <ServicesPreviewSection />
      <TestimonialsSection />
      {/* <NewsletterSection /> */}
    </Layout>
  );
};

export default Index;
