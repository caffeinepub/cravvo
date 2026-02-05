import { Section, SectionHeader } from '../Section';
import { Card } from '@/components/ui/card';
import { Clock, Zap, Activity, PlusSquare, CalendarClock } from 'lucide-react';

const benefits = [
  {
    icon: Clock,
    title: 'Minimal Waiting',
    description: 'Skip the queue and walk into a ready dining experience.',
  },
  {
    icon: Zap,
    title: 'Faster Food Service',
    description: 'Your food is prepared and ready when you arrive.',
  },
  {
    icon: Activity,
    title: 'Live Order Status',
    description: 'Track your order preparation in real-time.',
  },
  {
    icon: PlusSquare,
    title: 'Flexible Add-Ons',
    description: 'Order more items during your meal seamlessly.',
  },
  {
    icon: CalendarClock,
    title: 'Predictable Dining Schedules',
    description: 'Plan your day with confidence knowing your table is ready.',
  },
];

export function ForCustomersSection() {
  return (
    <Section id="for-customers" background="muted">
      <SectionHeader
        title="For Customers"
        subtitle="A dining experience designed around your time and convenience."
      />
      
      <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
        {benefits.map((benefit, index) => (
          <Card key={index} className="p-6 border-0 shadow-soft text-center">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <benefit.icon className="h-6 w-6 text-primary" />
            </div>
            <h3 className="font-semibold mb-2">{benefit.title}</h3>
            <p className="text-sm text-muted-foreground">{benefit.description}</p>
          </Card>
        ))}
      </div>
    </Section>
  );
}
