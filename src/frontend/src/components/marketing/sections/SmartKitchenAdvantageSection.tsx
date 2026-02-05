import { Section, SectionHeader } from '../Section';
import { Card } from '@/components/ui/card';
import { Package, Clock3, Users, Zap } from 'lucide-react';

const advantages = [
  {
    icon: Package,
    title: 'Batch Preparation of Similar Dishes',
    description: 'Group identical orders together for efficient cooking.',
  },
  {
    icon: Clock3,
    title: 'Time-Based Grouping',
    description: 'Organize orders by arrival time for optimal freshness.',
  },
  {
    icon: Users,
    title: 'Reduced Stress and Manpower',
    description: 'Predictable workflow means less chaos and fewer staff needed.',
  },
  {
    icon: Zap,
    title: 'Faster, Consistent Service',
    description: 'Streamlined operations deliver quality at speed.',
  },
];

export function SmartKitchenAdvantageSection() {
  return (
    <Section background="muted">
      <SectionHeader
        title="Smart Kitchen Advantage"
        subtitle="Kitchen Order Grouping transforms how your kitchen operates during peak hours."
      />
      
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        {/* Left: Diagram */}
        <div className="order-2 lg:order-1">
          <Card className="p-0 border-0 shadow-large overflow-hidden">
            <img
              src="/assets/generated/kitchen-grouping-diagram.dim_1200x600.png"
              alt="Kitchen order grouping visualization"
              className="w-full h-auto"
            />
          </Card>
        </div>

        {/* Right: Advantages */}
        <div className="order-1 lg:order-2 space-y-6">
          {advantages.map((advantage, index) => (
            <div key={index} className="flex gap-4">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                <advantage.icon className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-1">{advantage.title}</h3>
                <p className="text-muted-foreground">{advantage.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
