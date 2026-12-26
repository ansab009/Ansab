import { FeatureStrip } from '../components/FeatureStrip';
import { GallerySection } from '../components/GallerySection';
import { Hero } from '../components/Hero';
import { SignatureDishes } from '../components/SignatureDishes';
import { StorySection } from '../components/StorySection';
import type { AppPage } from '../types';

interface HomeProps {
  onNavigate: (page: AppPage, sectionId?: string) => void;
  onOrderNow: () => void;
}

export function Home({ onNavigate, onOrderNow }: HomeProps) {
  return (
    <>
      <Hero
        onViewMenu={() => onNavigate('menu')}
        onOrderNow={onOrderNow}
      />
      <FeatureStrip />
      <SignatureDishes onViewFullMenu={() => onNavigate('menu')} />
      <GallerySection />
      <StorySection onExploreMenu={() => onNavigate('menu')} />
    </>
  );
}
