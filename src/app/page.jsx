import HeroSection from '@/components/home/HeroSection';
import ImpactAndPartners from '@/components/home/ImpactAndPartners';
import ServicesSection from '@/components/home/ServicesSection';
import ProjectsCarousel from '@/components/home/ProjectsCarousel';
import WhyInSociaSection from '@/components/home/WhyInSociaSection';
import FocusAreasGrid from '@/components/home/FocusAreasGrid';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ImpactAndPartners />
      <ServicesSection />
      <ProjectsCarousel />
      <WhyInSociaSection />
      <FocusAreasGrid />
    </>
  );
}
