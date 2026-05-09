import { HeroSection } from "@/components/home/HeroSection";
import { PainPointsSection } from "@/components/home/PainPointsSection";
import { ToolsSection } from "@/components/home/ToolsSection";
import { FearGreedStrip } from "@/components/home/FearGreedStrip";
import { BrokersSection } from "@/components/home/BrokersSection";
import { ScreenerPreview } from "@/components/home/ScreenerPreview";
import { NewsletterSection } from "@/components/home/NewsletterSection";
import { GuidesSection } from "@/components/home/GuidesSection";
import { TelegramSection, FinalCTASection } from "@/components/home/CTASections";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <PainPointsSection />
      <ToolsSection />
      <FearGreedStrip />
      <BrokersSection />
      <ScreenerPreview />
      <NewsletterSection />
      <GuidesSection />
      <TelegramSection />
      <FinalCTASection />
    </>
  );
}
