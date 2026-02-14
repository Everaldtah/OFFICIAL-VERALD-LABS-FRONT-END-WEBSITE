import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Sparkles, Zap, Shield, Code } from 'lucide-react';
import { Button } from '@/components/ui/button';

const statusChips = [
  { icon: Zap, label: 'Real-time detection' },
  { icon: Shield, label: 'Multi-tenant' },
  { icon: Code, label: 'SOC-ready' },
  { icon: Sparkles, label: 'API-first' },
];

export default function HeroSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Orbit Ring */}
        <div 
          className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(80vw,1000px)] h-[min(80vw,1000px)] rounded-full border border-white/5 orbit-ring transition-opacity duration-1000 ${isVisible ? 'opacity-25' : 'opacity-0'}`}
        />
        
        {/* Secondary Orbit */}
        <div 
          className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(95vw,1200px)] h-[min(95vw,1200px)] rounded-full border border-white/[0.03] transition-opacity duration-1000 delay-200 ${isVisible ? 'opacity-100' : 'opacity-0'}`}
          style={{ animation: 'orbit-rotate 25s linear infinite reverse' }}
        />
        
        {/* Glow Behind Orb */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(70vw,800px)] h-[min(70vw,800px)] rounded-full bg-violet-600/10 blur-[100px]" />
      </div>

      {/* Main Content */}
      <div 
        className={`relative z-10 w-full section-padding py-12 lg:py-20 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
      >
        <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
          {/* Central Orb Card */}
          <div 
            className={`relative w-[min(90vw,600px)] h-[min(90vw,600px)] lg:w-[min(62vw,860px)] lg:h-[min(62vw,860px)] rounded-full glass-card flex items-center justify-center mb-8 lg:mb-0 transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}
          >
            {/* Inner Glow */}
            <div className="absolute inset-4 rounded-full bg-gradient-to-br from-violet-500/10 via-transparent to-violet-500/5" />
            
            {/* Content Inside Orb */}
            <div className="relative z-10 flex flex-col items-center px-6 lg:px-16">
              {/* Eyebrow */}
              <span className="eyebrow mb-4 lg:mb-6">
                AI Security Platform
              </span>
              
              {/* Headline */}
              <h1 className="font-heading font-bold text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-[80px] text-slate-50 mb-4 lg:mb-6 leading-[0.95]">
                Orbital
                <br />
                <span className="text-gradient">Command</span>
              </h1>
              
              {/* Subheadline */}
              <p className="text-slate-400 text-base lg:text-lg xl:text-xl max-w-md lg:max-w-lg mb-6 lg:mb-8">
                Detect, correlate, and respond—across cloud, endpoints, and identities.
              </p>
              
              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row items-center gap-3 lg:gap-4">
                <Button
                  size="lg"
                  className="bg-violet-600 hover:bg-violet-500 text-white border-0 px-6 lg:px-8 py-5 lg:py-6 text-sm lg:text-base group btn-glow"
                >
                  Request Demo
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white/10 hover:bg-white/5 text-slate-300 hover:text-slate-100 px-6 lg:px-8 py-5 lg:py-6 text-sm lg:text-base"
                >
                  View Docs
                </Button>
              </div>
            </div>
            
            {/* Status Chips - Positioned around the orb */}
            {statusChips.map((chip, index) => {
              const positions = [
                'top-[12%] left-[8%]',
                'top-[12%] right-[8%]',
                'bottom-[18%] left-[8%]',
                'bottom-[18%] right-[8%]',
              ];
              
              return (
                <div
                  key={chip.label}
                  className={`absolute ${positions[index]} hidden lg:flex transition-all duration-500`}
                  style={{ transitionDelay: `${400 + index * 100}ms`, opacity: isVisible ? 1 : 0, transform: isVisible ? 'scale(1)' : 'scale(0.9)' }}
                >
                  <div className="glass-card rounded-2xl px-4 py-3 flex items-center gap-2 border-white/10">
                    <chip.icon className="w-4 h-4 text-violet-400" />
                    <span className="text-slate-300 text-sm font-medium whitespace-nowrap">
                      {chip.label}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
          
          {/* Mobile Status Chips */}
          <div 
            className={`flex flex-wrap justify-center gap-2 lg:hidden mt-4 transition-all duration-500 delay-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
          >
            {statusChips.map((chip) => (
              <div
                key={chip.label}
                className="glass-card rounded-xl px-3 py-2 flex items-center gap-1.5"
              >
                <chip.icon className="w-3.5 h-3.5 text-violet-400" />
                <span className="text-slate-300 text-xs font-medium">
                  {chip.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-navy to-transparent pointer-events-none" />
    </section>
  );
}
