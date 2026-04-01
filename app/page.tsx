import {
  FAQSection,
  FeatureGrid,
  FinalCta,
  LaunchSteps,
  PrintedGallery,
  ServicesPreview,
  UseCaseOverview,
  ValueStrip,
  WhiteLabelModel
} from "@/src/components/sections/home-sections";
import { HomeHero } from "@/src/components/sections/home-hero";

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <ValueStrip />
      <ServicesPreview />
      <WhiteLabelModel />
      <FeatureGrid />
      <LaunchSteps />
      <UseCaseOverview />
      <FAQSection />
      <PrintedGallery />
      <FinalCta />
    </>
  );
}
