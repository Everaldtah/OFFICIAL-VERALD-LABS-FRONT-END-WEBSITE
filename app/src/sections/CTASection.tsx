import { useEffect, useRef, useState } from 'react';
import { ArrowRight, MessageSquare, Building2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

type Page = 'home' | 'products' | 'services' | 'about' | 'contact' | 'dashboard';

interface CTASectionProps {
  onNavigate: (page: Page) => void;
}

const trustedBy = ['TechCorp', 'FinanceHub', 'HealthSys'];

export default function CTASection({ onNavigate }: CTASectionProps) {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative py-20 lg:py-32 overflow-hidden"
    >
      {/* Background - Secondary Navy */}
      <div className="absolute inset-0 bg-navy-50" />
      
      {/* Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-violet-600/15 rounded-full blur-[150px] pointer-events-none" />

      <div className="relative w-full section-padding">
        <div className="max-w-4xl mx-auto">
          <div 
            className={`glass-card rounded-3xl lg:rounded-[32px] p-8 lg:p-12 xl:p-16 text-center transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
          >
            {/* Eyebrow */}
            <span 
              className={`eyebrow mb-4 block transition-all duration-500 delay-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
            >
              Get Started
            </span>
            
            {/* Headline */}
            <h2 
              className={`font-heading font-bold text-3xl sm:text-4xl lg:text-5xl xl:text-6xl text-slate-50 mb-4 lg:mb-6 transition-all duration-500 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
            >
              Start building your
              <br />
              <span className="text-gradient">defense.</span>
            </h2>
            
            {/* Description */}
            <p 
              className={`text-slate-400 text-base lg:text-lg max-w-xl mx-auto mb-8 lg:mb-10 transition-all duration-500 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
            >
              Deploy agents, connect your stack, and let Verald correlate the 
              signal from the noise.
            </p>
            
            {/* CTAs */}
            <div 
              className={`flex flex-col sm:flex-row items-center justify-center gap-3 lg:gap-4 mb-8 lg:mb-10 transition-all duration-500 delay-400 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
            >
              <Button
                size="lg"
                onClick={() => onNavigate('contact')}
                className="bg-violet-600 hover:bg-violet-500 text-white border-0 px-8 py-6 text-base group btn-glow w-full sm:w-auto"
              >
                Request a demo
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => onNavigate('contact')}
                className="border-white/10 hover:bg-white/5 text-slate-300 hover:text-slate-100 px-8 py-6 text-base w-full sm:w-auto"
              >
                <MessageSquare className="w-4 h-4 mr-2" />
                Talk to sales
              </Button>
            </div>
            
            {/* Trusted By */}
            <div 
              className={`flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6 transition-all duration-500 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
            >
              <span className="text-slate-500 text-sm">Trusted by security teams at</span>
              <div className="flex items-center gap-4">
                {trustedBy.map((company) => (
                  <div key={company} className="flex items-center gap-1.5 text-slate-400">
                    <Building2 className="w-4 h-4" />
                    <span className="text-sm font-medium">{company}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
