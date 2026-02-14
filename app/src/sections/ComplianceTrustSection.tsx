import { useEffect, useRef, useState } from 'react';
import { Shield, Lock, FileCheck, Quote, Star, Building2 } from 'lucide-react';

const logos = [
  'SecureFlow',
  'NetShield',
  'CloudSentry',
  'IdentityCore',
  'DataVault',
  'AccessHub',
];

const complianceCards = [
  {
    icon: Shield,
    title: 'SOC 2 Type II',
    description: 'Controls mapped to detection, response, and access.',
  },
  {
    icon: Lock,
    title: 'GDPR',
    description: 'Data minimization, retention policies, and DPA available.',
  },
  {
    icon: FileCheck,
    title: 'ISO 27001',
    description: 'Aligned ISMS with continuous monitoring.',
  },
];

const testimonials = [
  {
    quote: 'We reduced mean time to respond by 60% in the first quarter.',
    author: 'Security Lead',
    company: 'Fintech',
    rating: 5,
  },
  {
    quote: 'Finally, a platform that speaks our language—without the alert fatigue.',
    author: 'CISO',
    company: 'SaaS',
    rating: 5,
  },
  {
    quote: 'Deployment took a day. Tuning took an hour.',
    author: 'IT Director',
    company: 'Healthcare',
    rating: 5,
  },
];

export default function ComplianceTrustSection() {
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
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-violet-600/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="w-full section-padding">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div 
            className={`text-center mb-12 lg:mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
          >
            <span className="eyebrow mb-4 block">Trust</span>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl text-slate-50 mb-4">
              Compliance <span className="text-gradient">& Trust</span>
            </h2>
            <p className="text-slate-400 text-base lg:text-lg max-w-2xl mx-auto">
              Built for teams that need audit trails, access controls, and proof of coverage.
            </p>
          </div>

          {/* Logo Row */}
          <div className="flex flex-wrap justify-center gap-3 lg:gap-4 mb-12 lg:mb-16">
            {logos.map((logo, index) => (
              <div
                key={logo}
                className={`glass-card rounded-full px-4 lg:px-6 py-2.5 lg:py-3 flex items-center gap-2 hover:bg-white/[0.06] transition-colors transition-all duration-500`}
                style={{ transitionDelay: `${200 + index * 50}ms`, opacity: isVisible ? 1 : 0, transform: isVisible ? 'scale(1)' : 'scale(0.95)' }}
              >
                <Building2 className="w-4 h-4 text-slate-500" />
                <span className="text-slate-400 text-sm font-medium">{logo}</span>
              </div>
            ))}
          </div>

          {/* Compliance Cards */}
          <div className="grid md:grid-cols-3 gap-4 lg:gap-6 mb-12 lg:mb-16">
            {complianceCards.map((card, index) => (
              <div
                key={card.title}
                className={`glass-card rounded-2xl lg:rounded-3xl p-5 lg:p-6 glass-card-hover transition-all duration-500`}
                style={{ transitionDelay: `${400 + index * 100}ms`, opacity: isVisible ? 1 : 0, transform: isVisible ? 'translateY(0)' : 'translateY(20px)' }}
              >
                <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-xl bg-violet-500/10 flex items-center justify-center mb-4">
                  <card.icon className="w-5 h-5 lg:w-6 lg:h-6 text-violet-400" />
                </div>
                <h3 className="font-heading font-semibold text-lg lg:text-xl text-slate-100 mb-2">
                  {card.title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  {card.description}
                </p>
              </div>
            ))}
          </div>

          {/* Testimonials */}
          <div className="grid md:grid-cols-3 gap-4 lg:gap-6">
            {testimonials.map((testimonial, index) => (
              <div
                key={testimonial.author}
                className={`glass-card rounded-2xl lg:rounded-3xl p-5 lg:p-6 relative transition-all duration-500`}
                style={{ transitionDelay: `${600 + index * 100}ms`, opacity: isVisible ? 1 : 0, transform: isVisible ? 'translateY(0)' : 'translateY(20px)' }}
              >
                {/* Quote Icon */}
                <div className="absolute top-4 right-4">
                  <Quote className="w-6 h-6 lg:w-8 lg:h-8 text-violet-500/20" />
                </div>
                
                {/* Rating */}
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
                  ))}
                </div>
                
                {/* Quote */}
                <p className="text-slate-200 text-sm lg:text-base leading-relaxed mb-4">
                  "{testimonial.quote}"
                </p>
                
                {/* Author */}
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 lg:w-10 lg:h-10 rounded-full bg-violet-500/20 flex items-center justify-center">
                    <span className="text-violet-400 text-sm font-medium">
                      {testimonial.author.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <div className="text-slate-300 text-sm font-medium">{testimonial.author}</div>
                    <div className="text-slate-500 text-xs">{testimonial.company}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
