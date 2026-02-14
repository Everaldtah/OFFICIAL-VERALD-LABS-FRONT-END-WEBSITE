import { useEffect, useRef, useState } from 'react';
import { ArrowRight, BarChart3, Search, FileText, TrendingUp, AlertTriangle, CheckCircle, Clock } from 'lucide-react';

const features = [
  'Noise reduction with scoring',
  'Natural language queries',
  'Scheduled reports',
];

const feedItems = [
  { type: 'warning', icon: AlertTriangle, color: 'text-amber-400', bg: 'bg-amber-500/10', title: 'Unusual API access pattern', time: '2m ago', score: 87 },
  { type: 'info', icon: CheckCircle, color: 'text-emerald-400', bg: 'bg-emerald-500/10', title: 'Policy compliance verified', time: '5m ago', score: 12 },
  { type: 'warning', icon: Clock, color: 'text-violet-400', bg: 'bg-violet-500/10', title: 'Stale credentials detected', time: '12m ago', score: 64 },
];

const stats = [
  { label: 'Signals', value: '2.4K', change: '+12%' },
  { label: 'False Pos', value: '0.3%', change: '-45%' },
  { label: 'MTTR', value: '4m', change: '-60%' },
];

export default function IntelligenceFeedSection() {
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
              className={`order-2 lg:order-1 transition-all duration-700 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-16'}`}
            >
              <span className="eyebrow mb-4 block">Insights</span>
              
              <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl xl:text-6xl text-slate-50 mb-4 lg:mb-6">
                Intelligence
                <br />
                <span className="text-gradient">Feed</span>
              </h2>
              
              <p className="text-slate-400 text-base lg:text-lg leading-relaxed mb-6 lg:mb-8 max-w-lg">
                Turn telemetry into decisions with ranked signals, entity context, 
                and recommended next steps.
              </p>
              
              {/* Feature List */}
              <div className="space-y-3 lg:space-y-4 mb-6 lg:mb-8">
                {features.map((feature, index) => (
                  <div
                    key={feature}
                    className={`flex items-center gap-3 transition-all duration-500`}
                    style={{ transitionDelay: `${300 + index * 100}ms`, opacity: isVisible ? 1 : 0, transform: isVisible ? 'translateX(0)' : 'translateX(-20px)' }}
                  >
                    <div className="w-8 h-8 lg:w-10 lg:h-10 rounded-xl bg-violet-500/10 flex items-center justify-center flex-shrink-0">
                      {index === 0 && <BarChart3 className="w-4 h-4 lg:w-5 lg:h-5 text-violet-400" />}
                      {index === 1 && <Search className="w-4 h-4 lg:w-5 lg:h-5 text-violet-400" />}
                      {index === 2 && <FileText className="w-4 h-4 lg:w-5 lg:h-5 text-violet-400" />}
                    </div>
                    <span className="text-slate-300 text-sm lg:text-base">{feature}</span>
                  </div>
                ))}
              </div>
              
              {/* CTA */}
              <button 
                className={`inline-flex items-center gap-2 text-violet-400 hover:text-violet-300 text-sm lg:text-base font-medium group transition-all duration-700 delay-600 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
              >
                Explore the feed
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            {/* Right - Dashboard UI */}
            <div 
              className={`order-1 lg:order-2 transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-16'}`}
            >
              <div className="relative">
                {/* Glow */}
                <div className="absolute -inset-4 bg-violet-600/10 rounded-3xl blur-2xl" />
                
                {/* Dashboard Card */}
                <div className="relative glass-card rounded-3xl p-4 lg:p-6 overflow-hidden">
                  {/* Header */}
                  <div className="flex items-center justify-between mb-4 lg:mb-6">
                    <div className="flex items-center gap-2">
                      <BarChart3 className="w-4 h-4 lg:w-5 lg:h-5 text-violet-400" />
                      <span className="text-slate-200 font-medium text-sm lg:text-base">Intelligence Feed</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="glass-card rounded-lg px-2 py-1 flex items-center gap-1.5">
                        <Search className="w-3 h-3 text-slate-400" />
                        <span className="text-slate-500 text-xs">Search...</span>
                      </div>
                    </div>
                  </div>
                  
                  {/* Stats Row */}
                  <div className="grid grid-cols-3 gap-3 mb-4 lg:mb-6">
                    {stats.map((stat, index) => (
                      <div
                        key={stat.label}
                        className={`glass-card rounded-xl p-3 transition-all duration-500`}
                        style={{ transitionDelay: `${400 + index * 100}ms`, opacity: isVisible ? 1 : 0, transform: isVisible ? 'translateY(0)' : 'translateY(20px)' }}
                      >
                        <div className="text-slate-500 text-xs mb-1">{stat.label}</div>
                        <div className="flex items-end gap-2">
                          <span className="text-slate-100 font-mono text-lg">{stat.value}</span>
                          <span className={`text-xs ${stat.change.startsWith('+') ? 'text-emerald-400' : 'text-emerald-400'}`}>
                            {stat.change}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  {/* Feed Items */}
                  <div className="space-y-2 mb-4 lg:mb-6">
                    {feedItems.map((item, index) => (
                      <div
                        key={item.title}
                        className={`glass-card rounded-xl p-3 flex items-center gap-3 hover:bg-white/[0.03] transition-colors cursor-pointer transition-all duration-500`}
                        style={{ transitionDelay: `${500 + index * 100}ms`, opacity: isVisible ? 1 : 0, transform: isVisible ? 'translateX(0)' : 'translateX(20px)' }}
                      >
                        <div className={`w-8 h-8 rounded-lg ${item.bg} flex items-center justify-center flex-shrink-0`}>
                          <item.icon className={`w-4 h-4 ${item.color}`} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="text-slate-200 text-sm truncate">{item.title}</div>
                          <div className="text-slate-500 text-xs">{item.time}</div>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="text-right">
                            <div className="text-slate-400 text-xs">Score</div>
                            <div className={`font-mono text-sm ${item.score > 70 ? 'text-amber-400' : item.score > 40 ? 'text-violet-400' : 'text-emerald-400'}`}>
                              {item.score}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  {/* Trend Chart */}
                  <div 
                    className={`glass-card rounded-xl p-4 transition-all duration-700 delay-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-slate-300 text-sm font-medium">Threat Trend</span>
                      <TrendingUp className="w-4 h-4 text-emerald-400" />
                    </div>
                    <div className="h-16 flex items-end gap-1">
                      {[40, 65, 45, 80, 55, 90, 70, 85, 60, 75, 50, 95].map((height, i) => (
                        <div
                          key={i}
                          className="flex-1 bg-violet-500/30 rounded-t-sm hover:bg-violet-500/50 transition-colors"
                          style={{ 
                            height: `${height}%`,
                            minHeight: '4px',
                            opacity: isVisible ? 1 : 0,
                            transition: `opacity 0.4s ease ${800 + i * 50}ms`,
                          }}
                        />
                      ))}
                    </div>
                    <div className="flex justify-between mt-2 text-slate-500 text-xs">
                      <span>00:00</span>
                      <span>06:00</span>
                      <span>12:00</span>
                      <span>18:00</span>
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
