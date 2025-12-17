import React, { useState } from 'react';
import { Mail, MapPin, Linkedin, Twitter, Phone, Globe, MessageCircle } from 'lucide-react';
import { PageView } from '../types';
import { useLanguage } from '../contexts/LanguageContext';

interface FooterProps {
  onNavigate: (page: PageView) => void;
}

// Logo Blanc vectoriel par défaut
const DefaultSiscLogoWhite = ({ className = "h-10 w-10" }) => (
  <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="50" cy="50" r="15" stroke="white" strokeWidth="4" />
    <circle cx="50" cy="50" r="6" fill="white" />
    
    <path d="M50 20 C 35 20, 20 35, 20 50 C 20 65, 30 75, 45 78" stroke="white" strokeWidth="6" strokeLinecap="round" opacity="0.8" />
    <circle cx="20" cy="50" r="4" fill="white" />
    <path d="M24 50 L 35 50" stroke="white" strokeWidth="3" />

    <path d="M50 80 C 65 80, 80 65, 80 50 C 80 35, 70 25, 55 22" stroke="white" strokeWidth="6" strokeLinecap="round" opacity="0.8" />
    <circle cx="80" cy="50" r="4" fill="white" />
    <path d="M76 50 L 65 50" stroke="white" strokeWidth="3" />
    
    <path d="M50 10 L 50 20" stroke="white" strokeWidth="4" />
    <path d="M50 80 L 50 90" stroke="white" strokeWidth="4" />
    <path d="M90 50 L 80 50" stroke="white" strokeWidth="4" />
    <path d="M20 50 L 10 50" stroke="white" strokeWidth="4" />
  </svg>
);

// Composant Logo Footer : Essaie de charger /logo-white.png, sinon affiche le SVG
const SiscLogoWhite = ({ className = "h-10 w-10" }) => {
  const [imgError, setImgError] = useState(false);

  if (imgError) {
    return <DefaultSiscLogoWhite className={className} />;
  }

  return (
    <img 
      src="/logo-white.png" 
      alt="SISC White Logo" 
      className={`object-contain ${className}`}
      onError={() => setImgError(true)}
    />
  );
};

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const { t } = useLanguage();

  const handleNavClick = (e: React.MouseEvent, page: PageView) => {
    e.preventDefault();
    onNavigate(page);
  };

  return (
    <footer className="bg-sisc-primary text-white pt-20 pb-10 border-t border-gray-800 relative overflow-hidden">
      {/* Decorative gradient blob */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-sisc-secondary opacity-10 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          
          {/* Brand Column */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <SiscLogoWhite className="h-12 w-12" />
              <div>
                <span className="text-2xl font-bold tracking-tight block">SISC</span>
                <span className="text-[10px] text-gray-300 font-bold tracking-wider uppercase block">Smart Industrial Systems & Consulting</span>
              </div>
            </div>
            <p className="text-gray-300 leading-relaxed text-sm max-w-sm">
              {t.footer.desc}
            </p>
            <div className="flex gap-4 pt-4">
              <a href="#" className="p-3 bg-white/10 rounded-full hover:bg-sisc-accent hover:text-white transition-all group">
                <Linkedin className="h-5 w-5 text-gray-300 group-hover:text-white" />
              </a>
              <a href="#" className="p-3 bg-white/10 rounded-full hover:bg-sisc-secondary hover:text-white transition-all group">
                <Twitter className="h-5 w-5 text-gray-300 group-hover:text-white" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:pl-10">
            <h3 className="text-lg font-bold mb-8 uppercase tracking-widest text-sisc-accent">{t.footer.nav_title}</h3>
            <ul className="space-y-4">
              {[
                { label: t.nav.home, val: PageView.HOME },
                { label: t.nav.about, val: PageView.ABOUT },
                { label: t.nav.services, val: PageView.SERVICES },
                { label: t.nav.projects, val: PageView.PROJECTS },
                { label: t.nav.contact, val: PageView.CONTACT },
              ].map((link) => (
                <li key={link.label}>
                  <a 
                    href={`#${link.val}`}
                    onClick={(e) => handleNavClick(e, link.val)}
                    className="text-gray-300 hover:text-sisc-secondary transition-colors flex items-center gap-3 hover:translate-x-1 duration-200"
                  >
                    <span className="w-1.5 h-1.5 bg-sisc-accent rounded-full"></span>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Mini */}
          <div>
            <h3 className="text-lg font-bold mb-8 uppercase tracking-widest text-sisc-secondary">{t.footer.contact_title}</h3>
            <ul className="space-y-6">
              <li className="flex items-start gap-4 group">
                <MapPin className="h-6 w-6 text-sisc-accent shrink-0" />
                <span className="text-gray-300 group-hover:text-white transition-colors">
                  6351 blv. Joseph-Renaud<br />
                  H1K 3T7, QC, CANADA
                </span>
              </li>
              <li className="flex items-center gap-4 group">
                <Phone className="h-6 w-6 text-sisc-accent shrink-0" />
                <a href="tel:+14385099110" className="text-gray-300 hover:text-white transition-colors">
                  +1 438 509 9110
                </a>
              </li>
              <li className="flex items-center gap-4 group">
                <MessageCircle className="h-6 w-6 text-sisc-accent shrink-0" />
                <a href="https://wa.me/14385099110" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-white transition-colors">
                  WhatsApp: +1 438 509 9110
                </a>
              </li>
              <li className="flex items-center gap-4 group">
                <Mail className="h-6 w-6 text-sisc-accent shrink-0" />
                <a href="mailto:info@siscgroupe.com" className="text-gray-300 hover:text-white transition-colors">
                  info@siscgroupe.com
                </a>
              </li>
              <li className="flex items-center gap-4 group">
                <Globe className="h-6 w-6 text-sisc-accent shrink-0" />
                <a href="https://www.siscgroupe.com" className="text-gray-300 hover:text-white transition-colors">
                  www.siscgroupe.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-400">
          <p>© {new Date().getFullYear()} SISC Group. {t.footer.rights}</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">{t.footer.legal}</a>
            <a href="#" className="hover:text-white transition-colors">{t.footer.privacy}</a>
            <a href="https://www.siscgroupe.com" className="hover:text-white transition-colors">www.siscgroupe.com</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;