import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Fingerprint, Network, Cloud } from 'lucide-react';

const agents = [
  {
    icon: Fingerprint,
    title: 'Identity Agent',
    description: 'Correlate login anomalies with access patterns across your entire identity infrastructure.',
    metric: '~12ms correlation',
    features: ['SSO Integration', 'MFA Monitoring', 'Privilege Tracking'],
    gradient: 'from-violet-500/20 to-violet-600/5',
  },
  {
    icon: Network,
    title: 'Network Agent',
    description: 'Detect lateral movement via behavioral flow analysis and anomaly detection.',
    metric: '99.97% coverage',
    features: ['Flow Analysis', 'Anomaly Detection', 'East-West Traffic'],
    gradient: 'from-emerald-500/20 to-emerald-600/5',
  },
  {
    icon: Cloud,
    title: 'Cloud Agent',
    description: 'Monitor config changes, permissions, and spend anomalies in real-time.',
    metric: 'Real-time',
    features: ['Config Drift', 'Cost Anomalies', 'IAM Monitoring'],
    gradient: 'from-amber-500/20 to-amber-600/5',
  },
];

export default function AgentGridSection() {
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
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] bg-violet-600/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="w-full section-padding">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div 
            className={`text-center mb-12 lg:mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
          >
            <span className="eyebrow mb-4 block">Capabilities</span>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl xl:text-6xl text-slate-50 mb-4 lg:mb-6">
              Agent <span className="text-gradient">Grid</span>
            </h2>
            <p className="text-slate-400 text-base lg:text-lg max-w-2xl mx-auto">
              Deploy autonomous modules that learn your environment and enforce 
              policy—without writing rules.
            </p>
          </div>

          {/* Agent Cards Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {agents.map((agent, index) => (
              <div
                key={agent.title}
                className={`group relative transition-all duration-700`}
                style={{ 
                  transitionDelay: `${200 + index * 150}ms`,
                  opacity: isVisible ? 1 : 0,
                  transform: isVisible 
                    ? index === 0 ? 'translateX(0)' : index === 2 ? 'translateX(0)' : 'translateY(0)'
                    : index === 0 ? 'translateX(-60px)' : index === 2 ? 'translateX(60px)' : 'translateY(60px)',
                }}
              >
                {/* Card Glow */}
                <div className={`absolute -inset-0.5 bg-gradient-to-r ${agent.gradient} rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl`} />
                
                {/* Card */}
                <div className="relative glass-card rounded-3xl p-6 lg:p-8 h-full flex flex-col glass-card-hover card-lift">
                  {/* Icon */}
                  <div className="w-12 h-12 lg:w-14 lg:h-14 rounded-2xl bg-violet-500/10 flex items-center justify-center mb-5 lg:mb-6 group-hover:scale-110 transition-transform duration-300">
                    <agent.icon className="w-6 h-6 lg:w-7 lg:h-7 text-violet-400" />
                  </div>
                  
                  {/* Title */}
                  <h3 className="font-heading font-semibold text-xl lg:text-2xl text-slate-100 mb-3">
                    {agent.title}
                  </h3>
                  
                  {/* Description */}
                  <p className="text-slate-400 text-sm lg:text-base leading-relaxed mb-5 flex-grow">
                    {agent.description}
                  </p>
                  
                  {/* Features */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {agent.features.map((feature) => (
                      <span
                        key={feature}
                        className="text-xs px-2.5 py-1 rounded-full bg-white/5 text-slate-400 border border-white/5"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                  
                  {/* Metric */}
                  <div className="flex items-center justify-between pt-4 border-t border-white/5">
                    <span className="font-mono text-xs text-slate-500 uppercase tracking-wider">
                      Performance
                    </span>
                    <span className="font-mono text-sm text-violet-400">
                      {agent.metric}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom CTA */}
          <div 
            className={`text-center mt-12 lg:mt-16 transition-all duration-700 delay-600 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
          >
            <button className="inline-flex items-center gap-2 text-violet-400 hover:text-violet-300 text-sm lg:text-base font-medium group">
              View all agents
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
