import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Globe, Server, Users, Share2 } from 'lucide-react';

const mapDots = Array.from({ length: 24 }, (_, i) => ({
  id: i,
  x: Math.random() * 80 + 10,
  y: Math.random() * 70 + 15,
  size: Math.random() * 4 + 4,
  hasRing: Math.random() > 0.6,
}));

const features = [
  { icon: Users, text: 'Entity graph with identity context' },
  { icon: Server, text: 'Cloud + on-prem in one view' },
  { icon: Share2, text: 'Export to SIEM or ticket' },
];

export default function ThreatMapSection() {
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
      className="relative min-h-screen flex items-center py-20 lg:py-32 overflow-hidden"
    >
      {/* Background World Map Outline */}
      <div className="absolute inset-0 opacity-[0.08]">
        <svg
          viewBox="0 0 1000 500"
          className="w-full h-full"
          preserveAspectRatio="xMidYMid slice"
        >
          <path
            d="M150,200 Q200,150 250,180 T350,160 T450,180 T550,150 T650,170 T750,140 T850,160"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.5"
            className="text-slate-400"
          />
          <path
            d="M100,250 Q180,220 280,240 T420,230 T560,250 T700,230 T840,250 T950,220"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.5"
            className="text-slate-400"
          />
          <path
            d="M200,300 Q280,280 360,300 T500,290 T640,310 T780,290 T920,310"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.5"
            className="text-slate-400"
          />
        </svg>
      </div>

      <div className="w-full section-padding">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left Content */}
            <div 
              className={`order-2 lg:order-1 transition-all duration-700 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-16'}`}
            >
              <span className="eyebrow mb-4 block">Visibility</span>
              
              <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl xl:text-6xl text-slate-50 mb-4 lg:mb-6">
                Live Threat
                <br />
                <span className="text-gradient">Map</span>
              </h2>
              
              <p className="text-slate-400 text-base lg:text-lg leading-relaxed mb-6 lg:mb-8 max-w-lg">
                See every suspicious session, lateral move, and exfiltration attempt 
                as it happens—mapped to users, assets, and cloud regions.
              </p>
              
              {/* Feature List */}
              <div className="space-y-3 lg:space-y-4 mb-6 lg:mb-8">
                {features.map((feature, index) => (
                  <div
                    key={feature.text}
                    className={`flex items-center gap-3 transition-all duration-500`}
                    style={{ transitionDelay: `${300 + index * 100}ms`, opacity: isVisible ? 1 : 0, transform: isVisible ? 'translateX(0)' : 'translateX(-20px)' }}
                  >
                    <div className="w-8 h-8 lg:w-10 lg:h-10 rounded-xl bg-violet-500/10 flex items-center justify-center flex-shrink-0">
                      <feature.icon className="w-4 h-4 lg:w-5 lg:h-5 text-violet-400" />
                    </div>
                    <span className="text-slate-300 text-sm lg:text-base">{feature.text}</span>
                  </div>
                ))}
              </div>
              
              {/* CTA */}
              <button 
                className={`inline-flex items-center gap-2 text-violet-400 hover:text-violet-300 text-sm lg:text-base font-medium group transition-all duration-500 delay-600 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
              >
                Explore the map
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            {/* Right Panel - Threat Map UI */}
            <div 
              className={`order-1 lg:order-2 transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-16'}`}
            >
              <div className="relative">
                {/* Glow Behind Panel */}
                <div className="absolute -inset-4 bg-violet-600/10 rounded-3xl blur-2xl" />
                
                {/* Glass Panel */}
                <div className="relative glass-card rounded-3xl p-4 lg:p-6 overflow-hidden">
                  {/* Panel Header */}
                  <div className="flex items-center justify-between mb-4 lg:mb-6">
                    <div className="flex items-center gap-2">
                      <Globe className="w-4 h-4 lg:w-5 lg:h-5 text-violet-400" />
                      <span className="text-slate-200 font-medium text-sm lg:text-base">Global Threat Monitor</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                      <span className="text-slate-400 text-xs">Live</span>
                    </div>
                  </div>
                  
                  {/* Map Visualization */}
                  <div className="relative aspect-[4/3] bg-gradient-to-br from-navy-100/50 to-navy/80 rounded-2xl overflow-hidden">
                    {/* Grid Lines */}
                    <div className="absolute inset-0 opacity-20">
                      <div className="absolute inset-0" style={{
                        backgroundImage: `
                          linear-gradient(rgba(123, 97, 255, 0.3) 1px, transparent 1px),
                          linear-gradient(90deg, rgba(123, 97, 255, 0.3) 1px, transparent 1px)
                        `,
                        backgroundSize: '40px 40px'
                      }} />
                    </div>
                    
                    {/* Map Dots */}
                    {mapDots.map((dot, index) => (
                      <div
                        key={dot.id}
                        className="absolute transition-all duration-500"
                        style={{
                          left: `${dot.x}%`,
                          top: `${dot.y}%`,
                          transitionDelay: `${400 + index * 20}ms`,
                          opacity: isVisible ? 1 : 0,
                          transform: isVisible ? 'scale(1)' : 'scale(0)',
                        }}
                      >
                        <div
                          className="rounded-full bg-slate-200 shadow-glow"
                          style={{
                            width: dot.size,
                            height: dot.size,
                          }}
                        />
                        {dot.hasRing && (
                          <div 
                            className="absolute inset-0 rounded-full border border-slate-400/25"
                            style={{
                              width: dot.size * 2.5,
                              height: dot.size * 2.5,
                              transform: 'translate(-30%, -30%)',
                            }}
                          />
                        )}
                      </div>
                    ))}
                    
                    {/* Stats Overlay */}
                    <div className="absolute bottom-4 left-4 right-4 flex justify-between">
                      <div className="glass-card rounded-xl px-3 py-2">
                        <div className="text-slate-400 text-xs mb-0.5">Active Sessions</div>
                        <div className="text-slate-100 font-mono text-sm lg:text-base">12,847</div>
                      </div>
                      <div className="glass-card rounded-xl px-3 py-2">
                        <div className="text-slate-400 text-xs mb-0.5">Threats Blocked</div>
                        <div className="text-emerald-400 font-mono text-sm lg:text-base">2,391</div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Bottom Stats Row */}
                  <div className="grid grid-cols-3 gap-3 mt-4">
                    {[
                      { label: 'Endpoints', value: '8.2K' },
                      { label: 'Cloud Regions', value: '24' },
                      { label: 'Uptime', value: '99.99%' },
                    ].map((stat, index) => (
                      <div
                        key={stat.label}
                        className="text-center transition-all duration-500"
                        style={{ transitionDelay: `${700 + index * 100}ms`, opacity: isVisible ? 1 : 0 }}
                      >
                        <div className="text-slate-100 font-mono text-lg">{stat.value}</div>
                        <div className="text-slate-500 text-xs">{stat.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
