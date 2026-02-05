import { Section, SectionHeader } from '../Section';
import { Card } from '@/components/ui/card';
import { Utensils, Scale, Lightbulb, TrendingUp, Building2 } from 'lucide-react';

const reasons = [
  {
    icon: Utensils,
    title: 'Built for Dine-In, Not Delivery',
    description: 'Purpose-built for the unique challenges of in-restaurant dining experiences.',
  },
  {
    icon: Scale,
    title: 'Balanced Risk Sharing',
    description: 'The 60/40 payment model protects both restaurants and customers.',
  },
  {
    icon: Lightbulb,
    title: 'Operational Intelligence',
    description: 'Smart algorithms optimize kitchen workflow and table management.',
  },
  {
    icon: TrendingUp,
    title: 'Strong Unit Economics',
    description: 'Proven to increase revenue per table while reducing operational costs.',
  },
  {
    icon: Building2,
    title: 'Infrastructure-Level Product',
    description: 'Not just software—a complete operating system for modern restaurants.',
  },
];

export function WhyCravvoWinsSection() {
  return (
    <Section background="muted">
      <SectionHeader
        title="Why Cravvo Wins"
        subtitle="The competitive advantages that make Cravvo the future of dine-in operations."
      />
      
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {reasons.map((reason, index) => (
          <Card
            key={index}
            className="p-6 border-0 shadow-soft hover:shadow-medium transition-all text-center"
          >
            <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <reason.icon className="h-7 w-7 text-primary" />
            </div>
            <h3 className="font-semibold text-lg mb-2">{reason.title}</h3>
            <p className="text-sm text-muted-foreground">{reason.description}</p>
          </Card>
        ))}
      </div>
    </Section>
  );
}
