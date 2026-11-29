import { AgreementTypesSection } from "@/components/landing/AgreementTypesSection";
import { AudienceStripSection } from "@/components/landing/AudienceStripSection";
import { DevelopersSection } from "@/components/landing/DevelopersSection";
import { DisputesSection } from "@/components/landing/DisputesSection";
import { IdentityReputationSection } from "@/components/landing/IdentityReputationSection";
import { LandingFooter } from "@/components/landing/LandingFooter";
import { LandingHeader } from "@/components/landing/LandingHeader";
import { LandingHero } from "@/components/landing/LandingHero";
import { RolesSection } from "@/components/landing/RolesSection";
import { VerticalsReleaseSection } from "@/components/landing/VerticalsReleaseSection";

export default function Home() {
  return (
    <div
      className="landing-shell min-h-screen antialiased"
      style={{ background: "#ECFEE8", color: "#331E36" }}
    >
      <LandingHeader />
      <main>
        <LandingHero />
        <AudienceStripSection />
        <AgreementTypesSection />
        <RolesSection />
        <VerticalsReleaseSection />
        <DisputesSection />
        <IdentityReputationSection />
        <DevelopersSection />
      </main>
      <LandingFooter />
    </div>
  );
}
