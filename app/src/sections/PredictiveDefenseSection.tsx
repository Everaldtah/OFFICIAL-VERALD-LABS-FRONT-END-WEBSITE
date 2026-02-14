import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Brain, Activity, Target, Zap } from 'lucide-react';

const features = [
  'Baseline in 24 hours',
  'Low-false-positive tuning',
  'Explainable signals',
];

const mlMetrics = [
  { label: 'Models', value: '47', icon: Brain },
  { label: 'Accuracy', value: '99.2%', icon: Target },
  { label: 'Latency', value: '<50ms', icon: Zap },
];

const actionChips = [
  { icon: Brain, label: 'Behavioral ML' },
  { icon: Activity, label: 'Risk scoring' },
];

export default function PredictiveDefenseSection() {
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
      <div className="w-full section-padding">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left - Content */}
            <div 
              className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-16'}`}
            >
              <span className="eyebrow mb-4 block">Detection</span>
              
              <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl xl:text-6xl text-slate-50 mb-4 lg:mb-6">
                Predictive
                <br />
                <span className="text-gradient">Defense</span>
              </h2>
              
              <p className="text-slate-400 text-base lg:text-lg leading-relaxed mb-6 lg:mb-8 max-w-lg">
                Behavioral models learn normal operations and surface deviations 
                before they become incidents.
              </p>
              
              {/* Feature List */}
              <div className="space-y-3 lg:space-y-4 mb-6 lg:mb-8">
                {features.map((feature, index) => (
                  <div
                    key={feature}
                    className={`flex items-center gap-3 transition-all duration-500`}
                    style={{ transitionDelay: `${300 + index * 100}ms`, opacity: isVisible ? 1 : 0, transform: isVisible ? 'translateX(0)' : 'translateX(-20px)' }}
                  >
                    <div className="w-6 h-6 rounded-full bg-violet-500/20 flex items-center justify-center flex-shrink-0">
                      <Activity className="w-3.5 h-3.5 text-violet-400" />
                    </div>
                    <span className="text-slate-300 text-sm lg:text-base">{feature}</span>
                  </div>
                ))}
              </div>
              
              {/* ML Metrics */}
              <div 
                className={`glass-card rounded-2xl p-4 mb-6 lg:mb-8 transition-all duration-700 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
              >
                <div className="grid grid-cols-3 gap-4">
                  {mlMetrics.map((metric) => (
                    <div key={metric.label} className="text-center">
                      <div className="w-8 h-8 mx-auto rounded-lg bg-violet-500/10 flex items-center justify-center mb-2">
                        <metric.icon className="w-4 h-4 text-violet-400" />
                      </div>
                      <div className="text-slate-100 font-mono text-lg">{metric.value}</div>
                      <div className="text-slate-500 text-xs">{metric.label}</div>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* CTA */}
              <button 
                className={`inline-flex items-center gap-2 text-violet-400 hover:text-violet-300 text-sm lg:text-base font-medium group transition-all duration-700 delay-600 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
              >
                Read the model docs
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            {/* Right - Visual */}
            <div 
              className={`relative transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-16'}`}
            >
              {/* Glow */}
              <div className="absolute -inset-4 bg-violet-600/10 rounded-3xl blur-2xl" />
              
              {/* Visual Card */}
              <div className="relative glass-card rounded-3xl overflow-hidden aspect-[4/5]">
                {/* Background */}
                <div className="absolute inset-0 bg-gradient-to-br from-navy-200 via-navy-100 to-navy">
                  {/* Neural Network Visualization */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="relative w-full h-full">
                      {/* Nodes */}
                      {[
                        { x: 20, y: 30 },
                        { x: 50, y: 20 },
                        { x: 80, y: 30 },
                        { x: 30, y: 50 },
                        { x: 70, y: 50 },
                        { x: 50, y: 70 },
                        { x: 20, y: 70 },
                        { x: 80, y: 70 },
                      ].map((pos, i) => (
                        <div
                          key={i}
                          className="absolute w-3 h-3 lg:w-4 lg:h-4 rounded-full bg-violet-500/40 transition-all duration-500"
                          style={{
                            left: `${pos.x}%`,
                            top: `${pos.y}%`,
                            transform: 'translate(-50%, -50%)',
                            transitionDelay: `${400 + i * 50}ms`,
                            opacity: isVisible ? 1 : 0,
                          }}
                        >
                          <div className="absolute inset-0 rounded-full bg-violet-400 animate-ping opacity-30" />
                        </div>
                      ))}
                      
                      {/* Connections */}
                      <svg className="absolute inset-0 w-full h-full">
                        <defs>
                          <linearGradient id="neuralGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="rgba(123, 97, 255, 0.3)" />
                            <stop offset="100%" stopColor="rgba(123, 97, 255, 0.05)" />
                          </linearGradient>
                        </defs>
                        {[
                          [0, 3], [0, 4], [1, 3], [1, 4], [2, 3], [2, 4],
                          [3, 5], [4, 5], [3, 6], [4, 7], [5, 6], [5, 7],
                        ].map(([from, to], i) => {
                          const nodes = [
                            { x: 20, y: 30 }, { x: 50, y: 20 }, { x: 80, y: 30 },
                            { x: 30, y: 50 }, { x: 70, y: 50 },
                            { x: 50, y: 70 }, { x: 20, y: 70 }, { x: 80, y: 70 },
                          ];
                          return (
                            <line
                              key={i}
                              x1={`${nodes[from].x}%`}
                              y1={`${nodes[from].y}%`}
                              x2={`${nodes[to].x}%`}
                              y2={`${nodes[to].y}%`}
                              stroke="url(#neuralGradient)"
                              strokeWidth="1"
                              style={{
                                opacity: isVisible ? 1 : 0,
                                transition: `opacity 0.6s ease ${600 + i * 50}ms`,
                              }}
                            />
                          );
                        })}
                      </svg>
                      
                      {/* Center Brain Icon */}
                      <div 
                        className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 transition-all duration-700 delay-500 ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`}
                      >
                        <div className="w-20 h-20 lg:w-28 lg:h-28 rounded-full bg-violet-500/20 flex items-center justify-center">
                          <div className="w-14 h-14 lg:w-20 lg:h-20 rounded-full bg-violet-500/30 flex items-center justify-center">
                            <Brain className="w-8 h-8 lg:w-10 lg:h-10 text-violet-400" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Action Chips */}
                  <div className="absolute top-6 left-6 right-6 flex gap-3">
                    {actionChips.map((chip, index) => (
                      <div
                        key={chip.label}
                        className={`glass-card rounded-xl px-3 py-2 flex items-center gap-2 transition-all duration-500`}
                        style={{ transitionDelay: `${400 + index * 100}ms`, opacity: isVisible ? 1 : 0, transform: isVisible ? 'translateY(0)' : 'translateY(-20px)' }}
                      >
                        <chip.icon className="w-3.5 h-3.5 text-violet-400" />
                        <span className="text-slate-200 text-xs font-medium">{chip.label}</span>
                      </div>
                    ))}
                  </div>
                  
                  {/* Bottom Status */}
                  <div className="absolute bottom-0 left-0 right-0 p-4 lg:p-6 bg-gradient-to-t from-navy/90 to-transparent">
                    <div className="glass-card rounded-xl p-3 lg:p-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-slate-300 text-sm font-medium">ML Pipeline</span>
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                          <span className="text-emerald-400 text-xs">Training</span>
                        </div>
                      </div>
                      <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-violet-500 to-violet-400 rounded-full transition-all duration-1000 delay-800"
                          style={{ width: isVisible ? '78%' : '0%' }}
                        />
                      </div>
                      <div className="flex justify-between mt-2 text-xs text-slate-500">
                        <span>Data ingestion</span>
                        <span>78%</span>
                      </div>
                    </div>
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
