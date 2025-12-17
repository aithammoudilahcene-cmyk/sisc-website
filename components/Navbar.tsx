import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';
import { PageView } from '../types';
import { useLanguage } from '../contexts/LanguageContext';

interface NavbarProps {
  currentPage: PageView;
  onNavigate: (page: PageView) => void;
}

// --- DRAPEAUX SVG ---
const FlagFR = ({ className = "w-6 h-4" }) => (
  <svg viewBox="0 0 3 2" className={className} aria-label="Drapeau France">
    <rect width="1" height="2" x="0" fill="#002395" />
    <rect width="1" height="2" x="1" fill="#fff" />
    <rect width="1" height="2" x="2" fill="#ED2939" />
  </svg>
);

const FlagGB = ({ className = "w-6 h-4" }) => (
  <svg viewBox="0 0 60 40" className={className} aria-label="UK Flag">
    <rect width="60" height="40" fill="#012169"/>
    <path d="M0,0 L60,40 M60,0 L0,40" stroke="#fff" strokeWidth="6"/>
    <path d="M0,0 L60,40 M60,0 L0,40" stroke="#C8102E" strokeWidth="4"/>
    <path d="M30,0 v40 M0,20 h60" stroke="#fff" strokeWidth="10"/>
    <path d="M30,0 v40 M0,20 h60" stroke="#C8102E" strokeWidth="6"/>
  </svg>
);

const FlagIT = ({ className = "w-6 h-4" }) => (
  <svg viewBox="0 0 3 2" className={className} aria-label="Bandiera Italia">
    <rect width="1" height="2" x="0" fill="#009246" />
    <rect width="1" height="2" x="1" fill="#fff" />
    <rect width="1" height="2" x="2" fill="#ce2b37" />
  </svg>
);

// Logo SISC Vectoriel par défaut (Engrenage Circuit Bleu/Vert)
const DefaultSiscLogo = ({ className = "h-12 w-12" }) => (
  <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Cercle central tech */}
    <circle cx="50" cy="50" r="15" stroke="#003366" strokeWidth="4" />
    <circle cx="50" cy="50" r="6" fill="#7AB800" />
    
    {/* Partie Gauche (Bleu / Cyan) - Circuit */}
    <path d="M50 20 C 35 20, 20 35, 20 50 C 20 65, 30 75, 45 78" stroke="#00AEEF" strokeWidth="6" strokeLinecap="round" />
    <circle cx="20" cy="50" r="4" fill="#003366" />
    <path d="M24 50 L 35 50" stroke="#003366" strokeWidth="3" />

    {/* Partie Droite (Vert) - Engrenage */}
    <path d="M50 80 C 65 80, 80 65, 80 50 C 80 35, 70 25, 55 22" stroke="#7AB800" strokeWidth="6" strokeLinecap="round" />
    <circle cx="80" cy="50" r="4" fill="#7AB800" />
    <path d="M76 50 L 65 50" stroke="#7AB800" strokeWidth="3" />
    
    {/* Dents engrenage stylisées */}
    <path d="M50 10 L 50 20" stroke="#00AEEF" strokeWidth="4" />
    <path d="M50 80 L 50 90" stroke="#7AB800" strokeWidth="4" />
    <path d="M90 50 L 80 50" stroke="#7AB800" strokeWidth="4" />
    <path d="M20 50 L 10 50" stroke="#00AEEF" strokeWidth="4" />
  </svg>
);

// Composant Logo intelligent : Essaie de charger /logo.png, sinon affiche le SVG
export const SiscLogo = ({ className = "h-12 w-12" }) => {
  const [imgError, setImgError] = useState(false);

  if (imgError) {
    return <DefaultSiscLogo className={className} />;
  }

  return (
    <img 
      src="/logo.png" 
      alt="SISC Logo" 
      className={`object-contain ${className}`}
      onError={() => setImgError(true)}
    />
  );
};

const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isLangMenuOpen, setIsLangMenuOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();
  const langMenuRef = useRef<HTMLDivElement>(null);

  const navLinks = [
    { label: t.nav.home, value: PageView.HOME },
    { label: t.nav.about, value: PageView.ABOUT },
    { label: t.nav.services, value: PageView.SERVICES },
    { label: t.nav.projects, value: PageView.PROJECTS },
    { label: t.nav.contact, value: PageView.CONTACT },
  ];

  // Close language menu when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (langMenuRef.current && !langMenuRef.current.contains(event.target as Node)) {
        setIsLangMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [langMenuRef]);

  const handleNavClick = (e: React.MouseEvent, page: PageView) => {
    e.preventDefault(); // Empêche le rechargement brutal, laisse l'App gérer la transition fluide
    onNavigate(page);
    setIsOpen(false);
  };

  const languages = [
    { code: 'fr', label: 'Français', Flag: FlagFR },
    { code: 'en', label: 'English', Flag: FlagGB },
    { code: 'it', label: 'Italiano', Flag: FlagIT },
  ];

  const currentLang = languages.find(l => l.code === language) || languages[0];

  return (
    <nav className="bg-white/95 backdrop-blur-sm border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-24">
          {/* Logo Section */}
          <a 
            href={`#${PageView.HOME}`}
            className="flex items-center cursor-pointer" 
            onClick={(e) => handleNavClick(e, PageView.HOME)}
          >
            <div className="flex-shrink-0 flex items-center">
              <SiscLogo className="h-14 w-14 mr-3" />
              <div className="flex flex-col">
                <span className="font-bold text-3xl tracking-tight text-sisc-primary leading-none">SISC</span>
                <span className="hidden md:block text-[10px] text-gray-500 font-bold tracking-wider uppercase mt-1">
                  Smart Industrial Systems & Consulting
                </span>
              </div>
            </div>
          </a>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.value}
                href={`#${link.value}`}
                onClick={(e) => handleNavClick(e, link.value)}
                className={`text-sm font-bold tracking-wide transition-all duration-200 ${
                  currentPage === link.value
                    ? 'text-sisc-accent'
                    : 'text-gray-600 hover:text-sisc-primary'
                }`}
              >
                {link.label}
              </a>
            ))}

            {/* Language Dropdown Desktop */}
            <div className="relative" ref={langMenuRef}>
              <button 
                onClick={() => setIsLangMenuOpen(!isLangMenuOpen)}
                className="flex items-center gap-2 px-3 py-2 rounded-full hover:bg-gray-50 transition-colors border border-transparent hover:border-gray-200"
              >
                <currentLang.Flag className="w-5 h-auto shadow-sm rounded-sm" />
                <span className="text-sm font-bold text-gray-700 uppercase">{language}</span>
                <ChevronDown className={`w-4 h-4 text-gray-500 transition-transform ${isLangMenuOpen ? 'rotate-180' : ''}`} />
              </button>

              {isLangMenuOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-xl border border-gray-100 py-1 overflow-hidden animate-fade-in">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => {
                        setLanguage(lang.code as any);
                        setIsLangMenuOpen(false);
                      }}
                      className={`w-full flex items-center gap-3 px-4 py-3 text-sm hover:bg-gray-50 transition-colors ${
                        language === lang.code ? 'bg-blue-50 text-sisc-primary font-bold' : 'text-gray-700'
                      }`}
                    >
                      <lang.Flag className="w-5 h-auto shadow-sm rounded-sm" />
                      {lang.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <a
              href={`#${PageView.CONTACT}`}
              onClick={(e) => handleNavClick(e, PageView.CONTACT)}
              className="bg-gradient-to-r from-sisc-primary to-sisc-secondary text-white px-6 py-2.5 rounded-full font-bold hover:shadow-lg transition-all shadow-md hover:to-sisc-accent inline-block"
            >
              {t.nav.cta}
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-4">
             {/* Mobile Language Trigger */}
             <button 
                onClick={() => setIsLangMenuOpen(!isLangMenuOpen)}
                className="flex items-center gap-2 p-2 rounded-lg hover:bg-gray-100"
              >
                <currentLang.Flag className="w-6 h-auto shadow-sm rounded-sm" />
                <ChevronDown className="w-4 h-4 text-gray-500" />
            </button>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-600 hover:text-sisc-primary focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Language Menu Mobile Overlay (if open) */}
      {isLangMenuOpen && (
        <div className="absolute top-24 right-4 md:right-32 w-48 bg-white rounded-xl shadow-xl border border-gray-100 py-1 overflow-hidden z-50 animate-fade-in md:hidden">
            {languages.map((lang) => (
            <button
                key={lang.code}
                onClick={() => {
                setLanguage(lang.code as any);
                setIsLangMenuOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 text-sm hover:bg-gray-50 transition-colors ${
                language === lang.code ? 'bg-blue-50 text-sisc-primary font-bold' : 'text-gray-700'
                }`}
            >
                <lang.Flag className="w-5 h-auto shadow-sm rounded-sm" />
                {lang.label}
            </button>
            ))}
        </div>
      )}

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 absolute w-full left-0 shadow-lg z-40">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <a
                key={link.value}
                href={`#${link.value}`}
                onClick={(e) => handleNavClick(e, link.value)}
                className={`block w-full text-left px-3 py-3 font-bold ${
                  currentPage === link.value
                    ? 'bg-blue-50 text-sisc-accent border-l-4 border-sisc-accent'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;