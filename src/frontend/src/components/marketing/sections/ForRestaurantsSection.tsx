import { Section, SectionHeader } from '../Section';
import { Card } from '@/components/ui/card';
import { ShieldCheck, TrendingUp, Gauge, DollarSign, BarChart3 } from 'lucide-react';

const benefits = [
  {
    icon: ShieldCheck,
    title: 'Reduced No-Shows',
    description: 'Advance payment commitment ensures serious reservations.',
  },
  {
    icon: TrendingUp,
    title: 'Higher Table Turnover',
    description: 'Faster service cycles mean more customers served per day.',
  },
  {
    icon: Gauge,
    title: 'Optimized Kitchen Workload',
    description: 'Pre-planned orders eliminate surprise rushes and chaos.',
  },
  {
    icon: DollarSign,
    title: 'Higher Average Order Value',
    description: 'Pre-ordering and add-ons increase per-customer revenue.',
  },
  {
    icon: BarChart3,
    title: 'Predictable Peak-Hour Operations',
    description: 'Know exactly what to prepare and when, every single day.',
  },
];

export function ForRestaurantsSection() {
  return (
    <Section id="for-restaurants">
      <SectionHeader
        title="For Restaurants"
        subtitle="Transform chaos into predictable, profitable operations."
      />
      
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        {/* Left: Benefits */}
        <div className="space-y-4">
          {benefits.map((benefit, index) => (
            <Card key={index} className="p-5 border-0 shadow-soft hover:shadow-medium transition-shadow">
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <benefit.icon className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">{benefit.title}</h3>
                  <p className="text-sm text-muted-foreground">{benefit.description}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Right: Dashboard Visual */}
        <div className="relative">
          <Card className="p-0 border-0 shadow-large overflow-hidden">
            <img
              src="/assets/generated/restaurant-dashboard-visual.dim_1400x900.png"
              alt="Restaurant operations dashboard"
              className="w-full h-auto"
            />
          </Card>
          <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-primary/10 rounded-full blur-3xl -z-10" />
        </div>
      </div>
    </Section>
  );
}
