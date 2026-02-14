import { useState } from 'react';
import { 
  Mail, MapPin, Send, Clock, Calendar,
  MessageSquare, ArrowRight, CheckCircle
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';

const contactInfo = [
  {
    icon: Mail,
    label: 'Email',
    value: 'hello@veraldlabs.co.uk',
    href: 'mailto:hello@veraldlabs.co.uk',
  },
  {
    icon: MapPin,
    label: 'Location',
    value: 'London, United Kingdom',
    href: '#',
  },
  {
    icon: Clock,
    label: 'Response Time',
    value: 'Within 24 hours',
    href: '#',
  },
];

const services = [
  'AI Agent Development',
  'SaaS Architecture',
  'Security Consulting',
  'Automation Systems',
  'Product Development',
  'Other',
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    service: '',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: '',
        email: '',
        company: '',
        service: '',
        message: '',
      });
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <div className="min-h-screen pt-24 lg:pt-32 pb-16 lg:pb-24">
      <div className="w-full section-padding">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12 lg:mb-16 animate-fade-in">
            <span className="eyebrow mb-4 block">Contact</span>
            <h1 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl xl:text-6xl text-slate-50 mb-4 lg:mb-6">
              Let's <span className="text-gradient">Talk</span>
            </h1>
            <p className="text-slate-400 text-base lg:text-lg max-w-2xl mx-auto">
              Have a project in mind? We'd love to hear about it. Get in touch and 
              let's build something amazing together.
            </p>
          </div>

          <div className="grid lg:grid-cols-5 gap-8 lg:gap-12">
            {/* Contact Info Sidebar */}
            <div className="lg:col-span-2 space-y-6 animate-slide-in-left">
              {/* Contact Cards */}
              <div className="space-y-4">
                {contactInfo.map((info, index) => (
                  <a
                    key={info.label}
                    href={info.href}
                    className="glass-card rounded-2xl p-5 flex items-center gap-4 hover:bg-white/[0.06] transition-colors group"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="w-12 h-12 rounded-xl bg-violet-500/10 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                      <info.icon className="w-5 h-5 text-violet-400" />
                    </div>
                    <div>
                      <div className="text-slate-500 text-xs uppercase tracking-wider mb-0.5">
                        {info.label}
                      </div>
                      <div className="text-slate-200 text-sm font-medium">
                        {info.value}
                      </div>
                    </div>
                  </a>
                ))}
              </div>

              {/* Calendar CTA */}
              <div className="glass-card rounded-2xl p-5 animate-slide-in-left animation-delay-300">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-violet-500/10 flex items-center justify-center flex-shrink-0">
                    <Calendar className="w-5 h-5 text-violet-400" />
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-slate-100 mb-1">
                      Schedule a Call
                    </h3>
                    <p className="text-slate-400 text-sm mb-3">
                      Book a 30-minute discovery call to discuss your project.
                    </p>
                    <button className="inline-flex items-center gap-2 text-violet-400 hover:text-violet-300 text-sm font-medium group">
                      Book now
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Quick Response */}
              <div className="glass-card rounded-2xl p-5 animate-slide-in-left animation-delay-400">
                <div className="flex items-center gap-3 mb-3">
                  <MessageSquare className="w-5 h-5 text-violet-400" />
                  <h3 className="font-heading font-semibold text-slate-100">
                    Quick Response
                  </h3>
                </div>
                <p className="text-slate-400 text-sm">
                  We typically respond to all inquiries within 24 hours. For urgent 
                  matters, please mention it in your message.
                </p>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-3 animate-slide-in-right animation-delay-200">
              <div className="glass-card rounded-3xl p-6 lg:p-8">
                {isSubmitted ? (
                  <div className="text-center py-12 animate-scale-in">
                    <div className="w-16 h-16 mx-auto rounded-full bg-emerald-500/10 flex items-center justify-center mb-4">
                      <CheckCircle className="w-8 h-8 text-emerald-400" />
                    </div>
                    <h3 className="font-heading font-semibold text-xl text-slate-100 mb-2">
                      Message Sent!
                    </h3>
                    <p className="text-slate-400 text-sm">
                      We'll get back to you within 24 hours.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div className="space-y-2">
                        <Label htmlFor="name" className="text-slate-300 text-sm">
                          Name
                        </Label>
                        <Input
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Your name"
                          required
                          className="bg-white/5 border-white/10 text-slate-200 placeholder:text-slate-500 focus:border-violet-500/50 focus:ring-violet-500/20"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email" className="text-slate-300 text-sm">
                          Email
                        </Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="you@company.com"
                          required
                          className="bg-white/5 border-white/10 text-slate-200 placeholder:text-slate-500 focus:border-violet-500/50 focus:ring-violet-500/20"
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-5">
                      <div className="space-y-2">
                        <Label htmlFor="company" className="text-slate-300 text-sm">
                          Company
                        </Label>
                        <Input
                          id="company"
                          name="company"
                          value={formData.company}
                          onChange={handleChange}
                          placeholder="Your company"
                          className="bg-white/5 border-white/10 text-slate-200 placeholder:text-slate-500 focus:border-violet-500/50 focus:ring-violet-500/20"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="service" className="text-slate-300 text-sm">
                          Service Interest
                        </Label>
                        <select
                          id="service"
                          name="service"
                          value={formData.service}
                          onChange={handleChange}
                          className="w-full h-10 px-3 rounded-md bg-white/5 border border-white/10 text-slate-200 text-sm focus:border-violet-500/50 focus:ring-1 focus:ring-violet-500/20 outline-none"
                        >
                          <option value="" className="bg-navy">Select a service</option>
                          {services.map((service) => (
                            <option key={service} value={service} className="bg-navy">
                              {service}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message" className="text-slate-300 text-sm">
                        Message
                      </Label>
                      <Textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Tell us about your project..."
                        required
                        rows={5}
                        className="bg-white/5 border-white/10 text-slate-200 placeholder:text-slate-500 focus:border-violet-500/50 focus:ring-violet-500/20 resize-none"
                      />
                    </div>

                    <Button
                      type="submit"
                      className="w-full bg-violet-600 hover:bg-violet-500 text-white border-0 py-6 group"
                    >
                      Send Message
                      <Send className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
