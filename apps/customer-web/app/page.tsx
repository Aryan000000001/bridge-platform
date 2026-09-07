import { DownloadApp } from '@/components/landing/download-app';
import { Hero } from '@/components/landing/hero';
import { PopularServices } from '@/components/landing/services';
import {
  ExpertCtaAndFaq,
  ExpertsAndReviews,
  HowItWorks,
  WhyBridge,
} from '@/components/landing/value-sections';

export default function HomePage() {
  return (
    <>
      <Hero />
      <PopularServices />
      <HowItWorks />
      <WhyBridge />
      <ExpertsAndReviews />
      <DownloadApp />
      <ExpertCtaAndFaq />
    </>
  );
}
