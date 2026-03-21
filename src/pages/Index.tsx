import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ImpactSection from "@/components/ImpactSection";
import WhatWeDo from "@/components/WhatWeDo";
import StudentJourney from "@/components/StudentJourney";
import WhyNextStep from "@/components/WhyNextStep";
import CreatorSection from "@/components/CreatorSection";
import CommunitySection from "@/components/CommunitySection";
import BlogSection from "@/components/BlogSection";
import BlogSubmissionForm from "@/components/BlogSubmissionForm";
import SocialProofStrip from "@/components/SocialProofStrip";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background noise">
      <Navbar />
      <Hero />
      <ImpactSection />
      <WhatWeDo />
      <StudentJourney />
      <WhyNextStep />
      <CreatorSection />
      <CommunitySection />
      <BlogSection />
      <BlogSubmissionForm />
      <SocialProofStrip />
      <Footer />
    </div>
  );
};

export default Index;
