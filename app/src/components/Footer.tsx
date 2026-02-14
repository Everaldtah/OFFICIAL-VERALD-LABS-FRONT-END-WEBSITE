import { Shield, Github, Twitter, Linkedin, Mail, MapPin } from 'lucide-react';

type Page = 'home' | 'products' | 'services' | 'about' | 'contact' | 'dashboard';

interface FooterProps {
  onNavigate: (page: Page) => void;
}

const footerLinks = {
  product: [
    { label: 'AI Agents', page: 'products' as Page },
    { label: 'Autonomous Systems', page: 'products' as Page },
    { label: 'Security Tools', page: 'products' as Page },
    { label: 'Developer APIs', page: 'products' as Page },
  ],
  company: [
    { label: 'About', page: 'about' as Page },
    { label: 'Services', page: 'services' as Page },
    { label: 'Contact', page: 'contact' as Page },
    { label: 'Dashboard', page: 'dashboard' as Page },
  ],
  resources: [
    { label: 'Documentation', page: 'products' as Page },
    { label: 'API Reference', page: 'products' as Page },
    { label: 'Changelog', page: 'products' as Page },
    { label: 'Status', page: 'dashboard' as Page },
  ],
  legal: [
    { label: 'Privacy Policy', page: 'products' as Page },
    { label: 'Terms of Service', page: 'products' as Page },
    { label: 'Cookie Policy', page: 'products' as Page },
    { label: 'Security', page: 'products' as Page },
  ],
};

const socialLinks = [
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Github, href: '#', label: 'GitHub' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: Mail, href: '#', label: 'Email' },
];

export default function Footer({ onNavigate }: FooterProps) {
  const handleLinkClick = (page: Page) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-white/5 bg-navy/50 backdrop-blur-sm">
      {/* Top gradient line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-violet-500/50 to-transparent" />
      
      <div className="section-padding py-16 lg:py-20">
        <div className="max-w-7xl mx-auto">
          {/* Main Footer Content */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 lg:gap-12 mb-12">
            {/* Brand Column */}
            <div className="col-span-2 md:col-span-3 lg:col-span-2">
              <button
                onClick={() => handleLinkClick('home')}
                className="flex items-center gap-2 mb-4 group"
              >
                <div className="relative w-10 h-10">
                  <div className="absolute inset-0 bg-violet-500/20 rounded-lg rotate-45 group-hover:rotate-90 transition-transform duration-500" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Shield className="w-5 h-5 text-violet-400" />
                  </div>
                </div>
                <span className="font-heading font-bold text-xl text-slate-50">
                  VeraldLabs
                </span>
              </button>
              
              <p className="text-slate-400 text-sm leading-relaxed mb-6 max-w-sm">
                Building autonomous AI systems for cybersecurity, productivity, and developer tooling. 
                Based in the UK, serving teams worldwide.
              </p>
              
              <div className="flex items-center gap-3 text-slate-400 text-sm mb-4">
                <MapPin className="w-4 h-4 text-violet-400" />
                <span>London, United Kingdom</span>
              </div>
              
              {/* Social Links */}
              <div className="flex items-center gap-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-violet-400 hover:border-violet-500/30 transition-colors"
                    aria-label={social.label}
                  >
                    <social.icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>
            
            {/* Product Links */}
            <div>
              <h4 className="font-heading font-semibold text-slate-200 mb-4 text-sm uppercase tracking-wider">
                Product
              </h4>
              <ul className="space-y-3">
                {footerLinks.product.map((link) => (
                  <li key={link.label}>
                    <button
                      onClick={() => handleLinkClick(link.page)}
                      className="text-slate-400 hover:text-violet-400 text-sm transition-colors"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            
            {/* Company Links */}
            <div>
              <h4 className="font-heading font-semibold text-slate-200 mb-4 text-sm uppercase tracking-wider">
                Company
              </h4>
              <ul className="space-y-3">
                {footerLinks.company.map((link) => (
                  <li key={link.label}>
                    <button
                      onClick={() => handleLinkClick(link.page)}
                      className="text-slate-400 hover:text-violet-400 text-sm transition-colors"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            
            {/* Resources Links */}
            <div>
              <h4 className="font-heading font-semibold text-slate-200 mb-4 text-sm uppercase tracking-wider">
                Resources
              </h4>
              <ul className="space-y-3">
                {footerLinks.resources.map((link) => (
                  <li key={link.label}>
                    <button
                      onClick={() => handleLinkClick(link.page)}
                      className="text-slate-400 hover:text-violet-400 text-sm transition-colors"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            
            {/* Legal Links */}
            <div>
              <h4 className="font-heading font-semibold text-slate-200 mb-4 text-sm uppercase tracking-wider">
                Legal
              </h4>
              <ul className="space-y-3">
                {footerLinks.legal.map((link) => (
                  <li key={link.label}>
                    <button
                      onClick={() => handleLinkClick(link.page)}
                      className="text-slate-400 hover:text-violet-400 text-sm transition-colors"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          
          {/* Bottom Bar */}
          <div className="pt-8 border-t border-white/5">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <p className="text-slate-500 text-sm">
                © {new Date().getFullYear()} VeraldLabs. All rights reserved.
              </p>
              
              <div className="flex items-center gap-6">
                <span className="text-slate-500 text-sm">
                  Made with precision in London
                </span>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-slate-400 text-sm">All systems operational</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
