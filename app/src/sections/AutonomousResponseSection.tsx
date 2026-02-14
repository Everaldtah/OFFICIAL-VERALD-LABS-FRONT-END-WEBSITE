import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Shield, Bell, Play, Pause, CheckCircle } from 'lucide-react';

const features = [
  'Playbooks with safe dry-run mode',
  'Human-in-the-loop for critical actions',
  'Audit trail by default',
];

const actionChips = [
  { icon: Shield, label: 'Auto-isolate' },
  { icon: Bell, label: 'Notify team' },
];

export default function AutonomousResponseSection() {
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
            {/* Left - Photo Card */}
            <div 
              className={`relative transition-all duration-700 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-16'}`}
            >
              {/* Glow */}
              <div className="absolute -inset-4 bg-violet-600/10 rounded-3xl blur-2xl" />
              
              {/* Photo Card */}
              <div className="relative glass-card rounded-3xl overflow-hidden aspect-[4/5] lg:aspect-[4/5]">
                {/* Image Placeholder - Editorial Style */}
                <div className="absolute inset-0 bg-gradient-to-br from-navy-200 via-navy-100 to-navy">
                  {/* Abstract Tech Pattern */}
                  <div className="absolute inset-0 opacity-30">
                    <div className="absolute inset-0 dot-pattern" />
                  </div>
                  
                  {/* Central Visual */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="relative">
                      {/* Shield Icon */}
                      <div 
                        className={`w-32 h-32 lg:w-48 lg:h-48 rounded-full bg-violet-500/20 flex items-center justify-center transition-all duration-700 delay-300 ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`}
                      >
                        <div className="w-24 h-24 lg:w-36 lg:h-36 rounded-full bg-violet-500/30 flex items-center justify-center">
                          <Shield className="w-12 h-12 lg:w-16 lg:h-16 text-violet-400" />
                        </div>
                      </div>
                      
                      {/* Orbiting Elements */}
                      <div 
                        className="absolute inset-0 animate-spin"
                        style={{ animationDuration: '20s' }}
                      >
                        <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-violet-400" />
                      </div>
                      <div 
                        className="absolute inset-[-20px] animate-spin"
                        style={{ animationDuration: '15s', animationDirection: 'reverse' }}
                      >
                        <div className="absolute top-0 right-0 w-2 h-2 rounded-full bg-emerald-400" />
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
                  
                  {/* Bottom Status Bar */}
                  <div className="absolute bottom-0 left-0 right-0 p-4 lg:p-6 bg-gradient-to-t from-navy/90 to-transparent">
                    <div className="glass-card rounded-xl p-3 lg:p-4">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-slate-300 text-sm font-medium">Response Status</span>
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                          <span className="text-emerald-400 text-xs">Active</span>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-emerald-400" />
                          <span className="text-slate-400 text-xs">Threat isolated in 0.3s</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-emerald-400" />
                          <span className="text-slate-400 text-xs">Team notified via Slack</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right - Content */}
            <div 
              className={`transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-16'}`}
            >
              <span className="eyebrow mb-4 block">Response</span>
              
              <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl xl:text-6xl text-slate-50 mb-4 lg:mb-6">
                Autonomous
                <br />
                <span className="text-gradient">Response</span>
              </h2>
              
              <p className="text-slate-400 text-base lg:text-lg leading-relaxed mb-6 lg:mb-8 max-w-lg">
                When thresholds breach, Verald acts—isolate hosts, revoke sessions, 
                and notify the team with full context.
              </p>
              
              {/* Feature List */}
              <div className="space-y-3 lg:space-y-4 mb-6 lg:mb-8">
                {features.map((feature, index) => (
                  <div
                    key={feature}
                    className={`flex items-center gap-3 transition-all duration-500`}
                    style={{ transitionDelay: `${400 + index * 100}ms`, opacity: isVisible ? 1 : 0, transform: isVisible ? 'translateX(0)' : 'translateX(-20px)' }}
                  >
                    <div className="w-6 h-6 rounded-full bg-violet-500/20 flex items-center justify-center flex-shrink-0">
                      <CheckCircle className="w-3.5 h-3.5 text-violet-400" />
                    </div>
                    <span className="text-slate-300 text-sm lg:text-base">{feature}</span>
                  </div>
                ))}
              </div>
              
              {/* Playbook Preview */}
              <div 
                className={`glass-card rounded-2xl p-4 mb-6 lg:mb-8 transition-all duration-700 delay-600 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-slate-300 text-sm font-medium">Active Playbook</span>
                  <div className="flex items-center gap-2">
                    <button className="w-7 h-7 rounded-lg bg-violet-500/20 flex items-center justify-center hover:bg-violet-500/30 transition-colors">
                      <Play className="w-3 h-3 text-violet-400" />
                    </button>
                    <button className="w-7 h-7 rounded-lg bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors">
                      <Pause className="w-3 h-3 text-slate-400" />
                    </button>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-3 text-sm">
                    <span className="text-slate-500">1.</span>
                    <span className="text-slate-400">Detect anomaly threshold breach</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <span className="text-slate-500">2.</span>
                    <span className="text-slate-400">Isolate affected endpoint</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <span className="text-slate-500">3.</span>
                    <span className="text-slate-400">Notify security team</span>
                  </div>
                </div>
              </div>
              
              {/* CTA */}
              <button 
                className={`inline-flex items-center gap-2 text-violet-400 hover:text-violet-300 text-sm lg:text-base font-medium group transition-all duration-700 delay-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
              >
                See response playbooks
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
