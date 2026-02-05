import { Layout } from './Layout';
import { HeroSection } from './sections/HeroSection';
import { ProblemSection } from './sections/ProblemSection';
import { HowCravvoWorksSection } from './sections/HowCravvoWorksSection';
import { CoreProductPillarsSection } from './sections/CoreProductPillarsSection';
import { ForCustomersSection } from './sections/ForCustomersSection';
import { ForRestaurantsSection } from './sections/ForRestaurantsSection';
import { SmartKitchenAdvantageSection } from './sections/SmartKitchenAdvantageSection';
import { PricingSection } from './sections/PricingSection';
import { WhyCravvoWinsSection } from './sections/WhyCravvoWinsSection';
import { FinalCTASection } from './sections/FinalCTASection';

export function HomePage() {
  return (
    <Layout>
      <HeroSection />
      <ProblemSection />
      <HowCravvoWorksSection />
      <CoreProductPillarsSection />
      <ForCustomersSection />
      <ForRestaurantsSection />
      <SmartKitchenAdvantageSection />
      <PricingSection />
      <WhyCravvoWinsSection />
      <FinalCTASection />
    </Layout>
  );
}
