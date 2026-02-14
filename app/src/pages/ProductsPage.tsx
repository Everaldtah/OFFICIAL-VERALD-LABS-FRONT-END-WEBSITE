import { useEffect, useRef, useState } from 'react';
import { 
  Code2, Shield, Database, Bot, Cpu, 
  ArrowRight, Terminal 
} from 'lucide-react';
import { Button } from '@/components/ui/button';

const products = [
  {
    icon: Code2,
    title: 'AI Coding Assistant',
    description: 'Intelligent code completion, review, and optimization powered by advanced language models. Accelerate development while maintaining quality.',
    status: 'Live',
    features: ['Smart completions', 'Code review', 'Bug detection', 'Refactoring'],
    gradient: 'from-violet-500/20 to-violet-600/5',
  },
  {
    icon: Shield,
    title: 'Autonomous Pentesting',
    description: 'Continuous security assessment that discovers vulnerabilities before attackers do. Automated reconnaissance and exploitation testing.',
    status: 'Beta',
    features: ['Continuous scanning', 'Vulnerability DB', 'Report generation', 'Remediation'],
    gradient: 'from-emerald-500/20 to-emerald-600/5',
  },
  {
    icon: Database,
    title: 'Knowledge Vault Builder',
    description: 'Transform unstructured data into searchable, AI-powered knowledge bases. Connect documents, code, and conversations.',
    status: 'Live',
    features: ['Document parsing', 'Semantic search', 'AI summaries', 'Integrations'],
    gradient: 'from-amber-500/20 to-amber-600/5',
  },
  {
    icon: Bot,
    title: 'Agent Automation Studio',
    description: 'Build and deploy autonomous AI agents that handle workflows, respond to events, and integrate with your existing tools.',
    status: 'Coming Soon',
    features: ['Visual builder', 'Multi-agent', 'API integrations', 'Scheduling'],
    gradient: 'from-rose-500/20 to-rose-600/5',
  },
  {
    icon: Cpu,
    title: 'System Optimization',
    description: 'AI-driven performance tuning for cloud infrastructure. Automatically right-size resources and optimize costs.',
    status: 'Beta',
    features: ['Cost analysis', 'Right-sizing', 'Auto-scaling', 'Monitoring'],
    gradient: 'from-cyan-500/20 to-cyan-600/5',
  },
  {
    icon: Terminal,
    title: 'Developer Utilities',
    description: 'A suite of AI-powered tools for developers: regex generator, SQL optimizer, API tester, and documentation writer.',
    status: 'Live',
    features: ['Regex AI', 'SQL optimizer', 'API tester', 'Doc writer'],
    gradient: 'from-indigo-500/20 to-indigo-600/5',
  },
];

const getStatusBadge = (status: string) => {
  switch (status) {
    case 'Live':
      return 'status-badge-live';
    case 'Beta':
      return 'status-badge-beta';
    case 'Coming Soon':
      return 'status-badge-soon';
    default:
      return 'status-badge-soon';
  }
};

export default function ProductsPage() {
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
            <span className="eyebrow mb-4 block">Products</span>
            <h1 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl xl:text-6xl text-slate-50 mb-4 lg:mb-6">
              AI-Powered <span className="text-gradient">Tools</span>
            </h1>
            <p className="text-slate-400 text-base lg:text-lg max-w-2xl mx-auto">
              A suite of autonomous systems designed to enhance security, productivity, 
              and development workflows.
            </p>
          </div>

          {/* Products Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {products.map((product, index) => (
              <div
                key={product.title}
                className={`group relative transition-all duration-700`}
                style={{ transitionDelay: `${200 + index * 100}ms`, opacity: isVisible ? 1 : 0, transform: isVisible ? 'translateY(0)' : 'translateY(30px)' }}
              >
                {/* Card Glow */}
                <div className={`absolute -inset-0.5 bg-gradient-to-r ${product.gradient} rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl`} />
                
                {/* Card */}
                <div className="relative glass-card rounded-3xl p-6 lg:p-8 h-full flex flex-col glass-card-hover card-lift">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-5">
                    <div className="w-12 h-12 lg:w-14 lg:h-14 rounded-2xl bg-violet-500/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <product.icon className="w-6 h-6 lg:w-7 lg:h-7 text-violet-400" />
                    </div>
                    <span className={`status-badge ${getStatusBadge(product.status)}`}>
                      {product.status}
                    </span>
                  </div>
                  
                  {/* Title */}
                  <h3 className="font-heading font-semibold text-xl lg:text-2xl text-slate-100 mb-3">
                    {product.title}
                  </h3>
                  
                  {/* Description */}
                  <p className="text-slate-400 text-sm lg:text-base leading-relaxed mb-5 flex-grow">
                    {product.description}
                  </p>
                  
                  {/* Features */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {product.features.map((feature) => (
                      <span
                        key={feature}
                        className="text-xs px-2.5 py-1 rounded-full bg-white/5 text-slate-400 border border-white/5"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                  
                  {/* CTA */}
                  <button className="inline-flex items-center gap-2 text-violet-400 hover:text-violet-300 text-sm font-medium group/btn">
                    {product.status === 'Coming Soon' ? 'Join waitlist' : 'Learn more'}
                    <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom CTA */}
          <div 
            className={`mt-12 lg:mt-16 text-center transition-all duration-700 delay-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
          >
            <div className="glass-card rounded-2xl lg:rounded-3xl p-6 lg:p-8 inline-block">
              <div className="flex flex-col sm:flex-row items-center gap-4 lg:gap-6">
                <div className="text-center sm:text-left">
                  <h3 className="font-heading font-semibold text-lg lg:text-xl text-slate-100 mb-1">
                    Need a custom solution?
                  </h3>
                  <p className="text-slate-400 text-sm">
                    We build bespoke AI systems for enterprise needs.
                  </p>
                </div>
                <Button
                  className="bg-violet-600 hover:bg-violet-500 text-white border-0 px-6 py-5 group whitespace-nowrap"
                >
                  Contact us
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
