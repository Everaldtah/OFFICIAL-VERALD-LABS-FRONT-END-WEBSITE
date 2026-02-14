import { useEffect, useRef, useState } from 'react';
import { 
  Target, Lightbulb, Users, Globe, Code2,
  Zap, Shield, Cpu, ArrowRight
} from 'lucide-react';
import { Button } from '@/components/ui/button';

const stats = [
  { value: '10+', label: 'AI Systems Built' },
  { value: '5+', label: 'Years Experience' },
  { value: '50+', label: 'Enterprise Clients' },
  { value: '99.9%', label: 'Uptime SLA' },
];

const values = [
  {
    icon: Target,
    title: 'Precision',
    description: 'Every line of code, every model trained, every deployment executed with meticulous attention to detail.',
  },
  {
    icon: Lightbulb,
    title: 'Innovation',
    description: 'Pushing the boundaries of what AI can achieve, constantly exploring new approaches and technologies.',
  },
  {
    icon: Users,
    title: 'Partnership',
    description: 'We work alongside our clients as an extension of their team, invested in their success.',
  },
  {
    icon: Shield,
    title: 'Trust',
    description: 'Security and privacy are foundational. We build systems that protect and empower.',
  },
];

const techStack = [
  { icon: Code2, name: 'Modern Frameworks', items: ['React', 'Next.js', 'TypeScript', 'Node.js'] },
  { icon: Cpu, name: 'AI/ML', items: ['PyTorch', 'TensorFlow', 'OpenAI', 'LangChain'] },
  { icon: Zap, name: 'Infrastructure', items: ['AWS', 'GCP', 'Docker', 'Kubernetes'] },
  { icon: Shield, name: 'Security', items: ['SOC 2', 'GDPR', 'ISO 27001', 'Pen Testing'] },
];

export default function AboutPage() {
  const [isVisible, setIsVisible] = useState(false);
  const headerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="min-h-screen pt-24 lg:pt-32 pb-16 lg:pb-24">
      <div className="w-full section-padding">
        <div className="max-w-7xl mx-auto">
          {/* Hero Section */}
          <div
            ref={headerRef}
            className={`text-center mb-12 lg:mb-20 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
          >
            <span className="eyebrow mb-4 block">About</span>
            <h1 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl xl:text-6xl text-slate-50 mb-4 lg:mb-6">
              Building the <span className="text-gradient">Future</span>
            </h1>
            <p className="text-slate-400 text-base lg:text-lg max-w-3xl mx-auto leading-relaxed">
              VeraldLabs is an AI engineering studio based in London, dedicated to building 
              autonomous systems that transform how organizations work, secure, and innovate.
            </p>
          </div>

          {/* Story Section */}
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-16 lg:mb-24">
            <div 
              className={`transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}
            >
              <h2 className="font-heading font-bold text-2xl lg:text-3xl text-slate-100 mb-4">
                Our Story
              </h2>
              <div className="space-y-4 text-slate-400 text-sm lg:text-base leading-relaxed">
                <p>
                  Founded by an AI engineer and SaaS builder, VeraldLabs emerged from a simple 
                  observation: the future belongs to organizations that can harness AI not just 
                  as a tool, but as an autonomous partner in their operations.
                </p>
                <p>
                  What started as a solo venture building AI-powered security tools has evolved 
                  into a full-service studio creating everything from autonomous coding assistants 
                  to intelligent cybersecurity platforms.
                </p>
                <p>
                  Today, we work with enterprises and startups alike, helping them navigate the 
                  AI revolution with practical, production-ready systems that deliver real value 
                  from day one.
                </p>
              </div>
            </div>
            
            <div 
              className={`relative transition-all duration-700 delay-300 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}
            >
              <div className="absolute -inset-4 bg-violet-600/10 rounded-3xl blur-2xl" />
              <div className="relative glass-card rounded-3xl p-6 lg:p-8">
                <div className="grid grid-cols-2 gap-4 lg:gap-6">
                  {stats.map((stat, index) => (
                    <div
                      key={stat.label}
                      className="text-center p-4 transition-all duration-500"
                      style={{ transitionDelay: `${400 + index * 100}ms`, opacity: isVisible ? 1 : 0, transform: isVisible ? 'scale(1)' : 'scale(0.9)' }}
                    >
                      <div className="font-heading font-bold text-2xl lg:text-3xl text-violet-400 mb-1">
                        {stat.value}
                      </div>
                      <div className="text-slate-500 text-xs lg:text-sm">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Values Section */}
          <div 
            className={`mb-16 lg:mb-24 transition-all duration-700 delay-400 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
          >
            <div className="text-center mb-10 lg:mb-12">
              <h2 className="font-heading font-bold text-2xl lg:text-3xl text-slate-100 mb-3">
                Our Values
              </h2>
              <p className="text-slate-400 text-sm lg:text-base">
                The principles that guide everything we build
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
              {values.map((value, index) => (
                <div
                  key={value.title}
                  className={`glass-card rounded-2xl lg:rounded-3xl p-5 lg:p-6 glass-card-hover transition-all duration-500`}
                  style={{ transitionDelay: `${500 + index * 100}ms`, opacity: isVisible ? 1 : 0, transform: isVisible ? 'translateY(0)' : 'translateY(20px)' }}
                >
                  <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-xl bg-violet-500/10 flex items-center justify-center mb-4">
                    <value.icon className="w-5 h-5 lg:w-6 lg:h-6 text-violet-400" />
                  </div>
                  <h3 className="font-heading font-semibold text-lg text-slate-100 mb-2">
                    {value.title}
                  </h3>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Tech Stack Section */}
          <div 
            className={`mb-16 lg:mb-24 transition-all duration-700 delay-600 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
          >
            <div className="text-center mb-10 lg:mb-12">
              <h2 className="font-heading font-bold text-2xl lg:text-3xl text-slate-100 mb-3">
                Technology Stack
              </h2>
              <p className="text-slate-400 text-sm lg:text-base">
                Modern tools for modern problems
              </p>
            </div>
            
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
              {techStack.map((stack, index) => (
                <div
                  key={stack.name}
                  className={`glass-card rounded-2xl p-5 lg:p-6 transition-all duration-500`}
                  style={{ transitionDelay: `${700 + index * 100}ms`, opacity: isVisible ? 1 : 0, transform: isVisible ? 'translateY(0)' : 'translateY(20px)' }}
                >
                  <div className="w-10 h-10 rounded-xl bg-violet-500/10 flex items-center justify-center mb-4">
                    <stack.icon className="w-5 h-5 text-violet-400" />
                  </div>
                  <h3 className="font-heading font-semibold text-slate-100 mb-3">
                    {stack.name}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {stack.items.map((item) => (
                      <span
                        key={item}
                        className="text-xs px-2 py-1 rounded-full bg-white/5 text-slate-400 border border-white/5"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Mission Section */}
          <div 
            className={`glass-card rounded-3xl p-8 lg:p-12 text-center transition-all duration-700 delay-800 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
          >
            <div className="max-w-2xl mx-auto">
              <Globe className="w-10 h-10 lg:w-12 lg:h-12 text-violet-400 mx-auto mb-4" />
              <h2 className="font-heading font-bold text-2xl lg:text-3xl text-slate-100 mb-4">
                Our Mission
              </h2>
              <p className="text-slate-400 text-sm lg:text-base leading-relaxed mb-6">
                To democratize access to autonomous AI systems, enabling organizations of all 
                sizes to leverage the power of artificial intelligence for security, productivity, 
                and innovation. We believe in building technology that augments human capability, 
                not replaces it.
              </p>
              <Button
                className="bg-violet-600 hover:bg-violet-500 text-white border-0 px-6 py-5 group"
              >
                Join our journey
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
