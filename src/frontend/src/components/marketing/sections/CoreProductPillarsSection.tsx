import { Section, SectionHeader } from '../Section';
import { Card } from '@/components/ui/card';
import { CalendarCheck, Brain, Split, RefreshCw, Layers } from 'lucide-react';

const pillars = [
  {
    icon: CalendarCheck,
    title: 'Table Reservation + Pre-Order',
    description: 'Unified booking and ordering in one seamless flow, eliminating coordination gaps.',
  },
  {
    icon: Brain,
    title: 'Smart Slot & Prep-Time Intelligence',
    description: 'AI-driven scheduling that optimizes kitchen capacity and customer arrival times.',
  },
  {
    icon: Split,
    title: '60/40 Split Payment Model',
    description: 'Reduce no-shows with advance payment while keeping flexibility for add-ons.',
  },
  {
    icon: RefreshCw,
    title: 'Real-Time Add-On Ordering',
    description: 'Customers can order additional items during their meal without disrupting service.',
  },
  {
    icon: Layers,
    title: 'Kitchen Order Grouping',
    description: 'Batch similar dishes by time slots to reduce kitchen chaos and improve consistency.',
  },
];

export function CoreProductPillarsSection() {
  return (
    <Section id="features">
      <SectionHeader
        title="Core Product Pillars"
        subtitle="Five integrated capabilities that transform dine-in operations."
      />
      
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {pillars.map((pillar, index) => (
          <Card
            key={index}
            className="p-6 border-0 shadow-soft hover:shadow-medium transition-all hover:-translate-y-1"
          >
            <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
              <pillar.icon className="h-7 w-7 text-primary" />
            </div>
            <h3 className="font-semibold text-lg mb-2">{pillar.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{pillar.description}</p>
          </Card>
        ))}
      </div>
    </Section>
  );
}
