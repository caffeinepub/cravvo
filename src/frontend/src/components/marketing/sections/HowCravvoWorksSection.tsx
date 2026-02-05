import { Section, SectionHeader } from '../Section';
import { HowItWorksFlow } from '../HowItWorksFlow';

export function HowCravvoWorksSection() {
  return (
    <Section id="how-it-works">
      <SectionHeader
        title="How Cravvo Works"
        subtitle="A seamless flow from reservation to dining, designed for predictability and speed."
      />
      <HowItWorksFlow />
    </Section>
  );
}
