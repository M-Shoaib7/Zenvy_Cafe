import HeroSection from '@/components/home/HeroSection';
import MarqueeStrip from '@/components/home/MarqueeStrip';
import AboutSection from '@/components/home/AboutSection';
import CategoriesSection from '@/components/home/CategoriesSection';
import SignatureCarousel from '@/components/home/SignatureCarousel';
import ExperienceSection from '@/components/home/ExperienceSection';
import MenuPreviewSection from '@/components/home/MenuPreviewSection';
import TestimonialsSection from '@/components/home/TestimonialsSection';
import BookingCTASection from '@/components/home/BookingCTASection';
import GallerySection from '@/components/home/GallerySection';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <MarqueeStrip />
      <AboutSection />
      <CategoriesSection />
      <SignatureCarousel />
      <ExperienceSection />
      <MenuPreviewSection />
      <TestimonialsSection />
      <BookingCTASection />
      <GallerySection />
    </>
  );
}
