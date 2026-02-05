import { useInView } from '@/hooks/useInView';
import { Calendar, ShoppingCart, CreditCard, ChefHat, MapPin, PlusCircle, Wallet } from 'lucide-react';
import { cn } from '@/lib/utils';

const steps = [
  {
    icon: Calendar,
    label: 'Reserve table',
    description: 'Book your preferred time slot',
  },
  {
    icon: ShoppingCart,
    label: 'Pre-order food',
    description: 'Choose dishes in advance',
  },
  {
    icon: CreditCard,
    label: 'Pay 60% advance',
    description: 'Secure your reservation',
  },
  {
    icon: ChefHat,
    label: 'Kitchen prepares smartly',
    description: 'Optimized preparation timing',
  },
  {
    icon: MapPin,
    label: 'Arrive to a ready table',
    description: 'No waiting, food ready',
  },
  {
    icon: PlusCircle,
    label: 'Add items during dine-in',
    description: 'Order more as you dine',
  },
  {
    icon: Wallet,
    label: 'Pay remaining 40%',
    description: 'Complete your payment',
  },
];

function StepCard({ step, index, isVisible }: { step: typeof steps[0]; index: number; isVisible: boolean }) {
  return (
    <div
      className={cn(
        'flex flex-col items-center text-center transition-all duration-700',
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
      )}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <div className="relative">
        <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4 border-2 border-primary/20">
          <step.icon className="h-8 w-8 text-primary" />
        </div>
        <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-bold">
          {index + 1}
        </div>
      </div>
      <h3 className="font-semibold text-base mb-1">{step.label}</h3>
      <p className="text-sm text-muted-foreground">{step.description}</p>
    </div>
  );
}

export function HowItWorksFlow() {
  const { ref, isInView } = useInView({ threshold: 0.1 });

  return (
    <div ref={ref} className="relative">
      {/* Desktop: Horizontal flow */}
      <div className="hidden lg:block">
        <div className="relative">
          {/* Connection line */}
          <div className="absolute top-8 left-0 right-0 h-0.5 bg-gradient-to-r from-primary/20 via-primary/40 to-primary/20" />
          
          <div className="grid grid-cols-7 gap-4">
            {steps.map((step, index) => (
              <StepCard key={index} step={step} index={index} isVisible={isInView} />
            ))}
          </div>
        </div>
      </div>

      {/* Mobile/Tablet: Vertical flow */}
      <div className="lg:hidden">
        <div className="relative max-w-md mx-auto">
          {/* Connection line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary/20 via-primary/40 to-primary/20" />
          
          <div className="space-y-8">
            {steps.map((step, index) => (
              <div
                key={index}
                className={cn(
                  'flex gap-6 transition-all duration-700',
                  isInView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'
                )}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="relative flex-shrink-0">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center border-2 border-primary/20">
                    <step.icon className="h-8 w-8 text-primary" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-bold">
                    {index + 1}
                  </div>
                </div>
                <div className="flex-1 pt-2">
                  <h3 className="font-semibold text-base mb-1">{step.label}</h3>
                  <p className="text-sm text-muted-foreground">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
