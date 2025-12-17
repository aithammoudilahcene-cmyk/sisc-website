import React from 'react';
import { ArrowRight, CheckCircle } from 'lucide-react';
import { PageView } from '../types';
import { useLanguage } from '../contexts/LanguageContext';

interface HeroProps {
  onNavigate: (page: PageView) => void;
}

const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  const { t } = useLanguage();

  const handleNavClick = (e: React.MouseEvent, page: PageView) => {
    e.preventDefault();
    onNavigate(page);
  };

  return (
    <div className="relative bg-sisc-primary overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10" 
           style={{ backgroundImage: 'radial-gradient(#00A8E8 1px, transparent 1px)', backgroundSize: '30px 30px' }}>
      </div>

      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img
          className="w-full h-full object-cover opacity-30 mix-blend-overlay"
          src="https://picsum.photos/1920/1080?grayscale&blur=2"
          alt="Industrial Automation"
        />
        {/* Nouveau dégradé plus moderne: Bleu Profond -> Cyan subtil */}
        <div className="absolute inset-0 bg-gradient-to-r from-sisc-primary via-sisc-primary/95 to-sisc-primary/60" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 lg:py-40">
        <div className="lg:w-3/4">
          <div className="inline-flex items-center gap-2 px-3 py-1 border-l-4 border-sisc-accent bg-white/5 text-gray-300 font-medium text-sm mb-8 animate-fade-in backdrop-blur-sm">
            <span className="text-sisc-accent font-bold">SISC</span> {t.hero.tagline}
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold text-white tracking-tight mb-8 leading-tight animate-fade-in">
            {t.hero.title_prefix} <br />
            {/* Dégradé de texte Cyan -> Vert pour matcher le logo */}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sisc-secondary to-sisc-accent">
              {t.hero.title_suffix}
            </span>
          </h1>
          
          <p className="text-xl text-gray-300 mb-12 leading-relaxed max-w-2xl animate-fade-in border-l border-sisc-secondary/50 pl-6">
            {t.hero.description}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 mb-16 animate-fade-in">
            {/* Bouton Principal: Vert (Accent) */}
            <a 
              href={`#${PageView.SERVICES}`}
              onClick={(e) => handleNavClick(e, PageView.SERVICES)}
              className="px-8 py-4 bg-sisc-accent text-white font-bold hover:bg-white hover:text-sisc-primary transition-all flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(122,184,0,0.3)] rounded-lg cursor-pointer"
            >
              {t.hero.btn_services}
              <ArrowRight className="h-5 w-5" />
            </a>
            {/* Bouton Secondaire: Cyan/Bleu */}
            <a 
              href={`#${PageView.CONTACT}`}
              onClick={(e) => handleNavClick(e, PageView.CONTACT)}
              className="px-8 py-4 border border-sisc-secondary/50 text-white font-semibold hover:border-sisc-secondary hover:text-sisc-secondary transition-all flex items-center justify-center backdrop-blur-sm rounded-lg cursor-pointer"
            >
              {t.hero.btn_contact}
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-sm font-bold text-white animate-fade-in">
            {t.hero.badges.map((badge: string, idx: number) => (
              <div key={idx} className="flex items-center gap-3 bg-white/5 p-4 border border-white/10 backdrop-blur-sm rounded-lg hover:bg-white/10 transition-colors">
                <CheckCircle className="h-5 w-5 text-sisc-secondary" />
                <span>{badge}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;