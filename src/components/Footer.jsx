import React from 'react';
import { Mail, Phone, MessageCircle } from 'lucide-react';

const Footer = () => {
  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Portfolio', href: '#portfolio' },
  ];

  return (
    <footer className="bg-slate-950 text-white pt-16 pb-10">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand Column */}
          <div className="space-y-4">
            <span className="text-2xl font-bold tracking-tight uppercase">
              Sanjana <span className="text-indigo-400">Mishra</span>
            </span>
            <p className="text-slate-400 max-w-xs text-sm leading-relaxed">
              Helping brands grow their audience through creative social media strategies.
            </p>
          </div>

          {/* Navigation Links - Adding these back */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest mb-6 text-indigo-400">Navigation</h4>
            <ul className="space-y-4 text-slate-400 font-medium">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="hover:text-white transition-colors">{link.name}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest mb-6 text-indigo-400">Get In Touch</h4>
            <div className="flex flex-col gap-4">
              <a href="mailto:sanjum1607@gmail.com" className="flex items-center gap-3 text-slate-400 hover:text-white transition-colors">
                <Mail size={18} />
                <span className="text-sm">sanjum1607@gmail.com</span>
              </a>
              <a href="tel:8766304548" className="flex items-center gap-3 text-slate-400 hover:text-white transition-colors">
                <Phone size={18} />
                <span className="text-sm">+91 87663 04548</span>
              </a>
              <a href="https://wa.me/918766304548" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-slate-400 hover:text-white transition-colors">
                <MessageCircle size={18} />
                <span className="text-sm">WhatsApp Chat</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-slate-500 text-[10px] font-black uppercase tracking-[0.2em]">
          <p>© 2026 Sanjana Mishra</p>
          <p>Built for Social Growth</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
