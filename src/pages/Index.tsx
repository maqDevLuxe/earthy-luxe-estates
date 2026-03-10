import { useLenis } from "@/hooks/useLenis";
import Navbar from "@/components/landing/Navbar";
import Hero from "@/components/landing/Hero";
import MediaMentions from "@/components/landing/MediaMentions";
import PlatformBenefits from "@/components/landing/PlatformBenefits";
import ROIMetrics from "@/components/landing/ROIMetrics";
import AvailableProperties from "@/components/landing/AvailableProperties";
import InvestmentProcess from "@/components/landing/InvestmentProcess";
import DashboardPreview from "@/components/landing/DashboardPreview";
import CinematicProperty from "@/components/landing/CinematicProperty";
import FundedCounter from "@/components/landing/FundedCounter";
import MarketInsights from "@/components/landing/MarketInsights";
import LegalCompliance from "@/components/landing/LegalCompliance";
import InvestorStories from "@/components/landing/InvestorStories";
import CTAFooter from "@/components/landing/CTAFooter";

export default function Index() {
  useLenis();

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <MediaMentions />
      <PlatformBenefits />
      <ROIMetrics />
      <AvailableProperties />
      <InvestmentProcess />
      <DashboardPreview />
      <CinematicProperty />
      <FundedCounter />
      <MarketInsights />
      <LegalCompliance />
      <InvestorStories />
      <CTAFooter />
    </div>
  );
}
