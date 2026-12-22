import { Navbar } from '@/components/layout/Navbar';
import { ActivitiesSection } from '@/components/sections/ActivitiesSection';
import { AlumniSection } from '@/components/sections/AlumniSection';
import { HeroSection } from '@/components/sections/HeroSection';
import { PhotoGallerySection } from '@/components/sections/PhotoGallerySection';
import { SocialFeedSection } from '@/components/sections/SocialFeedSection';
import { SponsorsCarousel } from '@/components/sections/SponsorsCarousel';
import { UpcomingSection } from '@/components/sections/UpcomingSection';

export default function Home() {
  return (
    // Keep this page short: an overview that points to the other pages.
    <main id="main-content" tabIndex={-1} className="page-home min-h-screen w-full max-w-full overflow-x-clip bg-white">
      <Navbar />
      <HeroSection />
      <UpcomingSection />
      <SponsorsCarousel />
      <ActivitiesSection />
      <PhotoGallerySection />
      <AlumniSection />
      <SocialFeedSection />
    </main>
  );
}
