import { Section, SectionHeader } from '../Section';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Check } from 'lucide-react';

const plans = [
  {
    name: 'Basic',
    price: '₹1,499',
    period: '/month',
    description: 'Perfect for small restaurants getting started',
    features: [
      'Up to 50 reservations/month',
      'Basic pre-ordering',
      'Split payment support',
      'Email support',
      'Mobile app access',
    ],
    cta: 'Get Started',
    highlighted: false,
  },
  {
    name: 'Pro',
    price: '₹3,999',
    period: '/month',
    description: 'For growing restaurants with high volume',
    features: [
      'Unlimited reservations',
      'Smart kitchen grouping',
      'Advanced analytics',
      'Priority support',
      'Custom branding',
      'API access',
    ],
    cta: 'Get Started',
    highlighted: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: '',
    description: 'For restaurant chains and large operations',
    features: [
      'Everything in Pro',
      'Multi-location support',
      'Dedicated account manager',
      'Custom integrations',
      'SLA guarantee',
      'On-premise deployment option',
    ],
    cta: 'Contact Sales',
    highlighted: false,
  },
];

export function PricingSection() {
  const scrollToCTA = () => {
    const element = document.getElementById('cta');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <Section id="pricing">
      <SectionHeader
        title="Pricing"
        subtitle="Transparent, scalable pricing that grows with your business."
      />
      
      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {plans.map((plan, index) => (
          <Card
            key={index}
            className={`p-8 border-0 shadow-soft hover:shadow-large transition-all ${
              plan.highlighted
                ? 'ring-2 ring-primary shadow-large scale-105'
                : ''
            }`}
          >
            {plan.highlighted && (
              <div className="inline-block mb-4">
                <span className="text-xs font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full">
                  MOST POPULAR
                </span>
              </div>
            )}
            
            <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
            <div className="mb-4">
              <span className="text-4xl font-bold">{plan.price}</span>
              {plan.period && <span className="text-muted-foreground">{plan.period}</span>}
            </div>
            <p className="text-sm text-muted-foreground mb-6">{plan.description}</p>
            
            <Button
              className="w-full mb-6"
              variant={plan.highlighted ? 'default' : 'outline'}
              onClick={scrollToCTA}
            >
              {plan.cta}
            </Button>
            
            <ul className="space-y-3">
              {plan.features.map((feature, featureIndex) => (
                <li key={featureIndex} className="flex gap-3 text-sm">
                  <Check className="h-5 w-5 text-primary flex-shrink-0" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </Card>
        ))}
      </div>
    </Section>
  );
}
