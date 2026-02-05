import { Section } from '../Section';
import { Button } from '@/components/ui/button';
import { ArrowRight, Calendar } from 'lucide-react';

export function FinalCTASection() {
  return (
    <Section id="cta">
      <div className="max-w-4xl mx-auto text-center">
        <div className="bg-gradient-to-br from-primary/10 via-primary/5 to-background rounded-2xl p-12 md:p-16 shadow-large border border-primary/20">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-6">
            Ready to Transform Your Restaurant?
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join forward-thinking restaurants that are eliminating wait times and maximizing revenue with Cravvo.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="text-base">
              <Calendar className="mr-2 h-5 w-5" />
              Partner With Cravvo
            </Button>
            <Button size="lg" variant="outline" className="text-base">
              Request a Demo
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
          
          <p className="mt-8 text-sm text-muted-foreground">
            No credit card required • Setup in minutes • Cancel anytime
          </p>
        </div>
      </div>
    </Section>
  );
}
