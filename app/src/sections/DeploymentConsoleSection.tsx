import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Terminal, Settings, Heart, CheckCircle, Copy, RefreshCw } from 'lucide-react';

const features = [
  'One-line install',
  'Policy as code',
  'Health dashboards',
];

const actionChips = [
  { icon: Terminal, label: 'One-line install' },
  { icon: Settings, label: 'Policy sync' },
];

const deploymentSteps = [
  { step: 1, label: 'Download agent', status: 'complete' },
  { step: 2, label: 'Configure policy', status: 'complete' },
  { step: 3, label: 'Deploy to fleet', status: 'in-progress' },
  { step: 4, label: 'Verify health', status: 'pending' },
];

export default function DeploymentConsoleSection() {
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
            {/* Left - Visual */}
            <div 
              className={`relative order-2 lg:order-1 transition-all duration-700 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-16'}`}
            >
              {/* Glow */}
              <div className="absolute -inset-4 bg-violet-600/10 rounded-3xl blur-2xl" />
              
              {/* Visual Card */}
              <div className="relative glass-card rounded-3xl overflow-hidden aspect-[4/5]">
                {/* Background */}
                <div className="absolute inset-0 bg-gradient-to-br from-navy-200 via-navy-100 to-navy">
                  {/* Terminal/Code Visual */}
                  <div className="absolute inset-0 p-4 lg:p-6">
                    {/* Terminal Header */}
                    <div className="flex items-center gap-2 mb-4">
                      <div className="flex gap-1.5">
                        <div className="w-3 h-3 rounded-full bg-red-500/80" />
                        <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                        <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                      </div>
                      <div className="flex-1 text-center">
                        <span className="text-slate-500 text-xs">verald-agent-install.sh</span>
                      </div>
                    </div>
                    
                    {/* Code Content */}
                    <div 
                      className={`font-mono text-xs lg:text-sm space-y-2 transition-all duration-700 delay-300 ${isVisible ? 'opacity-100' : 'opacity-0'}`}
                    >
                      <div className="flex items-start gap-2">
                        <span className="text-slate-600 select-none">$</span>
                        <span className="text-slate-300">curl -fsSL https://verald.io/install | bash</span>
                      </div>
                      <div className="text-slate-500">Downloading Verald Agent...</div>
                      <div className="text-emerald-400">✓ Agent installed successfully</div>
                      <div className="text-slate-500 mt-4">Initializing configuration...</div>
                      <div className="text-violet-400">→ Connecting to control plane</div>
                      <div className="text-violet-400">→ Loading policy bundle</div>
                      <div className="text-emerald-400">✓ Configuration complete</div>
                      <div className="text-slate-500 mt-4">Starting agent service...</div>
                      <div className="text-emerald-400">✓ Agent running (PID: 2847)</div>
                    </div>
                    
                    {/* Copy Button */}
                    <div 
                      className={`absolute top-4 right-4 transition-all duration-500 delay-600 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
                    >
                      <button className="glass-card rounded-lg px-3 py-1.5 flex items-center gap-2 hover:bg-white/10 transition-colors">
                        <Copy className="w-3.5 h-3.5 text-slate-400" />
                        <span className="text-slate-400 text-xs">Copy</span>
                      </button>
                    </div>
                  </div>
                  
                  {/* Action Chips */}
                  <div className="absolute top-6 left-6 flex gap-3">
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
                  
                  {/* Bottom Deployment Progress */}
                  <div className="absolute bottom-0 left-0 right-0 p-4 lg:p-6 bg-gradient-to-t from-navy/90 to-transparent">
                    <div className="glass-card rounded-xl p-3 lg:p-4">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-slate-300 text-sm font-medium">Deployment Progress</span>
                        <div className="flex items-center gap-2">
                          <RefreshCw className="w-3.5 h-3.5 text-violet-400 animate-spin" />
                          <span className="text-violet-400 text-xs">In Progress</span>
                        </div>
                      </div>
                      <div className="space-y-2">
                        {deploymentSteps.map((step, index) => (
                          <div
                            key={step.step}
                            className={`flex items-center gap-3 transition-all duration-500`}
                            style={{ transitionDelay: `${700 + index * 100}ms`, opacity: isVisible ? 1 : 0, transform: isVisible ? 'translateX(0)' : 'translateX(-10px)' }}
                          >
                            <div className={`w-5 h-5 rounded-full flex items-center justify-center text-xs ${
                              step.status === 'complete' ? 'bg-emerald-500/20 text-emerald-400' :
                              step.status === 'in-progress' ? 'bg-violet-500/20 text-violet-400' :
                              'bg-white/5 text-slate-500'
                            }`}>
                              {step.status === 'complete' ? <CheckCircle className="w-3 h-3" /> : step.step}
                            </div>
                            <span className={`text-sm ${
                              step.status === 'complete' ? 'text-slate-300' :
                              step.status === 'in-progress' ? 'text-slate-200' :
                              'text-slate-500'
                            }`}>{step.label}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right - Content */}
            <div 
              className={`order-1 lg:order-2 transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-16'}`}
            >
              <span className="eyebrow mb-4 block">Deployment</span>
              
              <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl xl:text-6xl text-slate-50 mb-4 lg:mb-6">
                Deployment
                <br />
                <span className="text-gradient">Console</span>
              </h2>
              
              <p className="text-slate-400 text-base lg:text-lg leading-relaxed mb-6 lg:mb-8 max-w-lg">
                Roll out agents, manage policies, and monitor coverage from a 
                single pane—no reboot marathon required.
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
              
              {/* Health Stats */}
              <div 
                className={`glass-card rounded-2xl p-4 mb-6 lg:mb-8 transition-all duration-700 delay-600 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-slate-300 text-sm font-medium">Fleet Health</span>
                  <Heart className="w-4 h-4 text-emerald-400" />
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div className="text-center">
                    <div className="text-emerald-400 font-mono text-xl">98.5%</div>
                    <div className="text-slate-500 text-xs">Healthy</div>
                  </div>
                  <div className="text-center">
                    <div className="text-amber-400 font-mono text-xl">1.2%</div>
                    <div className="text-slate-500 text-xs">Warning</div>
                  </div>
                  <div className="text-center">
                    <div className="text-slate-400 font-mono text-xl">0.3%</div>
                    <div className="text-slate-500 text-xs">Offline</div>
                  </div>
                </div>
              </div>
              
              {/* CTA */}
              <button 
                className={`inline-flex items-center gap-2 text-violet-400 hover:text-violet-300 text-sm lg:text-base font-medium group transition-all duration-700 delay-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
              >
                View deployment guide
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
