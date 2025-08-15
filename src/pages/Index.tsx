import Navigation from '@/components/Navigation';
import HeroCarousel from '@/components/HeroCarousel';
import VideoSection from '@/components/VideoSection';
import AboutSection from '@/components/AboutSection';
import ProgramsSection from '@/components/ProgramsSection';
import EventsSection from '@/components/EventsSection';
import ImpactGallery from '@/components/ImpactGallery';
import AmakomImpactSection from '@/components/AmakomImpactSection';
import SuccessStories from '@/components/SuccessStories';
import DonationSection from '@/components/DonationSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <HeroCarousel />
      <VideoSection />
      <AboutSection />
      <ProgramsSection />
      <EventsSection />
      <ImpactGallery />
      <AmakomImpactSection />
      <SuccessStories />
      <DonationSection />
      <ContactSection />
      <Footer />
    </div>
  );
};

export default Index;
