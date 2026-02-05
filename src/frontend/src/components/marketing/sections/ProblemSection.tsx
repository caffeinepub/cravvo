import { Section, SectionHeader } from '../Section';
import { Card } from '@/components/ui/card';
import { Clock, TrendingDown, Flame, RotateCcw } from 'lucide-react';

const problems = [
  {
    icon: Clock,
    title: 'Long Wait Times',
    description: 'Customers frustrated by unpredictable delays during peak hours.',
  },
  {
    icon: TrendingDown,
    title: 'No-Shows Hurting Revenue',
    description: 'Reserved tables left empty, causing significant revenue loss.',
  },
  {
    icon: Flame,
    title: 'Kitchen Overload',
    description: 'Chaotic peak hours overwhelming kitchen staff and operations.',
  },
  {
    icon: RotateCcw,
    title: 'Inefficient Table Turnover',
    description: 'Slow service cycles reducing the number of customers served.',
  },
];

export function ProblemSection() {
  return (
    <Section background="muted">
      <SectionHeader
        title="The Dine-In Problem"
        subtitle="Existing systems treat reservations and ordering separately, creating chaos and inefficiency."
      />
      
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {problems.map((problem, index) => (
          <Card key={index} className="p-6 border-0 shadow-soft hover:shadow-medium transition-shadow">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
              <problem.icon className="h-6 w-6 text-primary" />
            </div>
            <h3 className="font-semibold text-lg mb-2">{problem.title}</h3>
            <p className="text-sm text-muted-foreground">{problem.description}</p>
          </Card>
        ))}
      </div>
      
      <div className="mt-12 p-6 rounded-lg bg-card border border-border">
        <p className="text-center text-muted-foreground">
          <span className="font-semibold text-foreground">The core issue:</span> Traditional systems handle reservations and ordering as separate workflows, leading to coordination failures and operational chaos.
        </p>
      </div>
    </Section>
  );
}
