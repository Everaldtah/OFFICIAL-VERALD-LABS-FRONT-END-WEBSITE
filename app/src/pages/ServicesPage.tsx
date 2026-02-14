import { useEffect, useRef, useState } from 'react';
import { 
  Bot, Layers, Shield, Zap, Rocket, Code2, 
  Check, MessageSquare 
} from 'lucide-react';
import { Button } from '@/components/ui/button';

const services = [
  {
    icon: Bot,
    title: 'Custom AI Agent Development',
    description: 'Bespoke autonomous agents tailored to your specific workflows and business requirements.',
    features: [
      'Workflow analysis & design',
      'Custom agent architecture',
      'Integration with existing tools',
      'Ongoing optimization',
    ],
  },
  {
    icon: Layers,
    title: 'SaaS Architecture Consulting',
    description: 'Expert guidance on building scalable, secure, and maintainable SaaS platforms.',
    features: [
      'System architecture design',
      'Technology stack selection',
      'Scalability planning',
      'Security best practices',
    ],
  },
  {
    icon: Zap,
    title: 'Automation Systems',
    description: 'End-to-end automation solutions that eliminate manual processes and boost efficiency.',
    features: [
      'Process automation',
      'CI/CD pipelines',
      'Data pipeline engineering',
      'Monitoring & alerting',
    ],
  },
  {
    icon: Shield,
    title: 'Cybersecurity & AI Tooling',
    description: 'Advanced security solutions powered by AI for threat detection and response.',
    features: [
      'Threat modeling',
      'Security automation',
      'Compliance frameworks',
      'Incident response',
    ],
  },
  {
    icon: Rocket,
    title: 'Rapid MVP Engineering',
    description: 'Fast-track your product from concept to market-ready MVP in weeks, not months.',
    features: [
      'Product strategy',
      'Rapid prototyping',
      'Full-stack development',
      'Launch support',
    ],
  },
];

const pricingTiers = [
  {
    name: 'Starter',
    description: 'For small teams getting started',
    price: '£2,500',
    period: 'per project',
    features: [
      'Initial consultation',
      'Basic automation setup',
      '2 weeks support',
      'Documentation',
    ],
    cta: 'Get started',
    highlighted: false,
  },
  {
    name: 'Professional',
    description: 'For growing organizations',
    price: '£7,500',
    period: 'per project',
    features: [
      'Full requirements analysis',
      'Custom solution development',
      '4 weeks support',
      'Training sessions',
      'Priority response',
    ],
    cta: 'Most popular',
    highlighted: true,
  },
  {
    name: 'Enterprise',
    description: 'For large-scale deployments',
    price: 'Custom',
    period: 'tailored pricing',
    features: [
      'Dedicated team',
      'Enterprise architecture',
      'Ongoing partnership',
      '24/7 support',
      'SLA guarantees',
    ],
    cta: 'Contact sales',
    highlighted: false,
  },
];

const workflowSteps = [
  { icon: MessageSquare, step: 1, title: 'Discovery', description: 'We understand your needs' },
  { icon: Layers, step: 2, title: 'Design', description: 'We architect the solution' },
  { icon: Code2, step: 3, title: 'Build', description: 'We develop with agility' },
  { icon: Rocket, step: 4, title: 'Deploy', description: 'We launch and optimize' },
];

export default function ServicesPage() {
  const [isVisible, setIsVisible] = useState(false);
  const headerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="min-h-screen pt-24 lg:pt-32 pb-16 lg:pb-24">
      <div className="w-full section-padding">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div
            ref={headerRef}
            className={`text-center mb-12 lg:mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
          >
            <span className="eyebrow mb-4 block">Services</span>
            <h1 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl xl:text-6xl text-slate-50 mb-4 lg:mb-6">
              Expert <span className="text-gradient">Solutions</span>
            </h1>
            <p className="text-slate-400 text-base lg:text-lg max-w-2xl mx-auto">
              From AI agent development to full-scale SaaS architecture, 
              we help you build the future.
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-16 lg:mb-24">
            {services.map((service, index) => (
              <div
                key={service.title}
                className={`group glass-card rounded-3xl p-6 lg:p-8 glass-card-hover card-lift transition-all duration-700`}
                style={{ transitionDelay: `${index * 100}ms`, opacity: isVisible ? 1 : 0, transform: isVisible ? 'translateY(0)' : 'translateY(30px)' }}
              >
                <div className="w-12 h-12 lg:w-14 lg:h-14 rounded-2xl bg-violet-500/10 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
                  <service.icon className="w-6 h-6 lg:w-7 lg:h-7 text-violet-400" />
                </div>
                
                <h3 className="font-heading font-semibold text-lg lg:text-xl text-slate-100 mb-3">
                  {service.title}
                </h3>
                
                <p className="text-slate-400 text-sm leading-relaxed mb-5">
                  {service.description}
                </p>
                
                <ul className="space-y-2">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm text-slate-500">
                      <Check className="w-4 h-4 text-violet-400 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Workflow Section */}
          <div 
            className={`mb-16 lg:mb-24 transition-all duration-700 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
          >
            <div className="text-center mb-10 lg:mb-12">
              <h2 className="font-heading font-bold text-2xl lg:text-3xl text-slate-100 mb-3">
                How We Work
              </h2>
              <p className="text-slate-400 text-sm lg:text-base">
                A proven process for delivering exceptional results
              </p>
            </div>
            
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
              {workflowSteps.map((step, index) => (
                <div
                  key={step.title}
                  className={`glass-card rounded-2xl p-5 lg:p-6 text-center relative transition-all duration-500`}
                  style={{ transitionDelay: `${400 + index * 100}ms`, opacity: isVisible ? 1 : 0, transform: isVisible ? 'translateY(0)' : 'translateY(20px)' }}
                >
                  {index < workflowSteps.length - 1 && (
                    <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-px bg-violet-500/30" />
                  )}
                  <div className="w-10 h-10 lg:w-12 lg:h-12 mx-auto rounded-xl bg-violet-500/10 flex items-center justify-center mb-3">
                    <step.icon className="w-5 h-5 lg:w-6 lg:h-6 text-violet-400" />
                  </div>
                  <div className="font-mono text-xs text-violet-400 mb-1">Step {step.step}</div>
                  <h4 className="font-heading font-semibold text-slate-100 mb-1">{step.title}</h4>
                  <p className="text-slate-500 text-xs">{step.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Pricing Section */}
          <div 
            className={`transition-all duration-700 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
          >
            <div className="text-center mb-10 lg:mb-12">
              <h2 className="font-heading font-bold text-2xl lg:text-3xl text-slate-100 mb-3">
                Pricing
              </h2>
              <p className="text-slate-400 text-sm lg:text-base">
                Transparent pricing for every stage of growth
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
              {pricingTiers.map((tier, index) => (
                <div
                  key={tier.name}
                  className={`relative rounded-3xl p-6 lg:p-8 transition-all duration-500 ${
                    tier.highlighted
                      ? 'bg-violet-600/10 border border-violet-500/30'
                      : 'glass-card'
                  }`}
                  style={{ transitionDelay: `${600 + index * 100}ms`, opacity: isVisible ? 1 : 0, transform: isVisible ? 'translateY(0)' : 'translateY(20px)' }}
                >
                  {tier.highlighted && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <span className="bg-violet-600 text-white text-xs font-medium px-3 py-1 rounded-full">
                        Most Popular
                      </span>
                    </div>
                  )}
                  
                  <h3 className="font-heading font-semibold text-lg lg:text-xl text-slate-100 mb-1">
                    {tier.name}
                  </h3>
                  <p className="text-slate-500 text-sm mb-4">{tier.description}</p>
                  
                  <div className="mb-6">
                    <span className="font-heading font-bold text-3xl lg:text-4xl text-slate-100">
                      {tier.price}
                    </span>
                    <span className="text-slate-500 text-sm ml-2">{tier.period}</span>
                  </div>
                  
                  <ul className="space-y-3 mb-6">
                    {tier.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2 text-sm text-slate-400">
                        <Check className="w-4 h-4 text-violet-400 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  
                  <Button
                    className={`w-full ${
                      tier.highlighted
                        ? 'bg-violet-600 hover:bg-violet-500 text-white'
                        : 'bg-white/5 hover:bg-white/10 text-slate-200 border border-white/10'
                    }`}
                  >
                    {tier.cta}
                  </Button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
