import { Navbar } from '@/components/layout/Navbar';
import { AlumniSection } from '@/components/sections/AlumniSection';
import { DataIOFeature } from '@/components/sections/DataIOFeature';
import { HeroSection } from '@/components/sections/HeroSection';
import { PhotoGallerySection } from '@/components/sections/PhotoGallerySection';
import { SocialFeedSection } from '@/components/sections/SocialFeedSection';
import { SponsorsCarousel } from '@/components/sections/SponsorsCarousel';
import { TracksSection } from '@/components/sections/TracksSection';
import { YearSection } from '@/components/sections/YearSection';

export default function Home() {
  return (
    // overflow-x: clip, not hidden, so the sticky photo frame keeps working.
    <main id="main-content" tabIndex={-1} className="page-home min-h-screen w-full max-w-full overflow-x-clip bg-white">
      <Navbar />
      <HeroSection />
      <SponsorsCarousel />
      <YearSection />
      <TracksSection />
      <DataIOFeature />
      <PhotoGallerySection />
      <AlumniSection />
      <SocialFeedSection />
    </main>
  );
}
