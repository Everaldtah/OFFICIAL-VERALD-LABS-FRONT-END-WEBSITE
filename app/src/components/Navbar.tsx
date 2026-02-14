import { useState, useEffect } from 'react';
import { Menu, X, Shield, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';

type Page = 'home' | 'products' | 'services' | 'about' | 'contact' | 'dashboard';

interface NavbarProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
}

const navLinks = [
  { label: 'Products', page: 'products' as Page },
  { label: 'Solutions', page: 'services' as Page },
  { label: 'About', page: 'about' as Page },
  { label: 'Contact', page: 'contact' as Page },
];

export default function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (page: Page) => {
    onNavigate(page);
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 animate-slide-in-top ${
          isScrolled
            ? 'bg-navy/80 backdrop-blur-xl border-b border-white/5'
            : 'bg-transparent'
        }`}
      >
        <div className="section-padding">
          <nav className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <button
              onClick={() => handleNavClick('home')}
              className="flex items-center gap-2 group"
            >
              <div className="relative w-8 h-8 lg:w-10 lg:h-10">
                <div className="absolute inset-0 bg-violet-500/20 rounded-lg rotate-45 group-hover:rotate-90 transition-transform duration-500" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Shield className="w-5 h-5 lg:w-6 lg:h-6 text-violet-400" />
                </div>
              </div>
              <span className="font-heading font-bold text-lg lg:text-xl text-slate-50">
                VeraldLabs
              </span>
            </button>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <button
                  key={link.page}
                  onClick={() => handleNavClick(link.page)}
                  className={`relative text-sm font-medium transition-colors ${
                    currentPage === link.page
                      ? 'text-violet-400'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {link.label}
                  {currentPage === link.page && (
                    <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-violet-500 rounded-full" />
                  )}
                </button>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="hidden lg:flex items-center gap-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleNavClick('dashboard')}
                className="text-slate-400 hover:text-slate-200 hover:bg-white/5"
              >
                Dashboard
              </Button>
              <Button
                size="sm"
                onClick={() => handleNavClick('contact')}
                className="bg-violet-600 hover:bg-violet-500 text-white border-0"
              >
                Get Started
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 text-slate-400 hover:text-slate-200"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </nav>
        </div>
      </header>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="fixed inset-x-0 top-16 z-40 lg:hidden animate-fade-in">
          <div className="section-padding py-4 bg-navy/95 backdrop-blur-xl border-b border-white/5">
            <div className="flex flex-col gap-2">
              {navLinks.map((link, index) => (
                <button
                  key={link.page}
                  onClick={() => handleNavClick(link.page)}
                  className={`flex items-center justify-between px-4 py-3 rounded-xl text-left transition-colors animate-slide-in-left`}
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <span className="font-medium">{link.label}</span>
                  <ChevronDown className="w-4 h-4 rotate-[-90deg]" />
                </button>
              ))}
              <div className="border-t border-white/5 my-2" />
              <button
                onClick={() => handleNavClick('dashboard')}
                className="flex items-center justify-between px-4 py-3 rounded-xl text-left text-slate-400 hover:bg-white/5 hover:text-slate-200 transition-colors"
              >
                <span className="font-medium">Dashboard</span>
                <ChevronDown className="w-4 h-4 rotate-[-90deg]" />
              </button>
              <Button
                onClick={() => handleNavClick('contact')}
                className="w-full bg-violet-600 hover:bg-violet-500 text-white border-0 mt-2"
              >
                Get Started
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
