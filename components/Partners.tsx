import React, { useState } from 'react';
import { ExternalLink, PlayCircle, Youtube } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

// --- LOGOS PAR DÉFAUT (SVG VECTORIELS) ---
const ScmLogo = ({ className = "h-12 w-auto" }) => (
  <svg viewBox="0 0 240 60" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="SCM Group Logo">
    <rect width="240" height="60" rx="4" fill="white" fillOpacity="0.1" />
    <path d="M30 42C25 42 22 38 22 32C22 28 25 25 32 25H42" stroke="#FFCB05" strokeWidth="4" strokeLinecap="round"/>
    <path d="M42 42H32C28 42 26 40 26 38" stroke="#FFCB05" strokeWidth="4" strokeLinecap="round"/>
    <text x="55" y="40" fill="white" fontFamily="Arial, sans-serif" fontWeight="bold" fontSize="32" letterSpacing="-1" fontStyle="italic">scm</text>
    <text x="120" y="40" fill="#FFCB05" fontFamily="Arial, sans-serif" fontWeight="bold" fontSize="32">group</text>
  </svg>
);

const CarmacLogo = ({ className = "h-12 w-auto" }) => (
  <svg viewBox="0 0 300 120" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="CARMAC Group Logo">
    <path d="M90 35 C 110 15, 190 15, 210 35" stroke="#00897b" strokeWidth="6" strokeLinecap="round" fill="none" />
    <path d="M80 45 C 100 70, 200 70, 220 45" stroke="#d97706" strokeWidth="6" strokeLinecap="round" fill="none" />
    <text x="150" y="90" fill="white" fontFamily="Arial, sans-serif" fontWeight="bold" fontSize="48" textAnchor="middle" letterSpacing="-1">carmac</text>
    <text x="150" y="110" fill="#d97706" fontFamily="Arial, sans-serif" fontWeight="normal" fontSize="12" textAnchor="middle" letterSpacing="2">WOODWORKING MACHINERIES</text>
  </svg>
);

const FantiniLogo = ({ className = "h-12 w-auto" }) => (
  <svg viewBox="0 0 220 60" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Fantini Group Logo">
    <rect x="0" y="5" width="50" height="50" rx="8" fill="#ef4444"/>
    <path d="M10 15L25 45L40 15" stroke="white" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
    <text x="65" y="42" fill="white" fontFamily="Times New Roman, serif" fontWeight="bold" fontSize="36">FANTINI</text>
  </svg>
);

// Composant Lecteur Vidéo (Version Lien Externe Sécurisé)
// Cette version évite l'erreur "Video unavailable" causée par les restrictions des partenaires.
const VideoPlayer = ({ videoUrl, title }: { videoUrl: string, title: string }) => {
  // Extraction propre de l'ID YouTube
  const videoIdMatch = videoUrl.match(/(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/);
  const videoId = videoIdMatch ? videoIdMatch[1] : null;

  if (!videoId) return <div className="bg-gray-800 w-full h-full flex items-center justify-center text-white text-xs">Vidéo non disponible</div>;

  // Image Haute Qualité (hqdefault existe toujours)
  const thumbnailUrl = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;

  return (
    <a 
      href={videoUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="absolute inset-0 w-full h-full cursor-pointer group bg-gray-900 block"
    >
      <img 
        src={thumbnailUrl} 
        alt={`Miniature ${title}`} 
        className="w-full h-full object-cover opacity-80 group-hover:opacity-60 transition-opacity duration-300"
      />
      
      {/* Overlay Centré */}
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <div className="w-16 h-16 bg-red-600/90 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-xl border-2 border-white/20 mb-3">
           <PlayCircle className="w-8 h-8 text-white ml-1 fill-white" />
        </div>
        <div className="flex items-center gap-2 text-white font-bold text-sm bg-black/50 px-3 py-1.5 rounded-full backdrop-blur-sm group-hover:bg-red-600/80 transition-colors">
          <Youtube className="w-4 h-4" />
          Regarder sur YouTube
        </div>
      </div>
    </a>
  );
};

const Partners: React.FC = () => {
  const { t } = useLanguage();

  const partners = [
    {
      id: "scm",
      name: "SCM Group",
      industry: t.partners.scm_ind,
      description: t.partners.scm_desc,
      url: "https://www.scmgroup.com",
      videoUrl: "https://www.youtube.com/watch?v=nvpvALZcTBM", 
      bgImage: "/scm_bg.jpg",
      logoImage: "/scm_logo.svg",
      DefaultLogo: ScmLogo
    },
    {
      id: "carmac",
      name: "CARMAC Group",
      industry: t.partners.carmac_ind,
      description: t.partners.carmac_desc,
      url: "https://www.carmacgroup.com/",
      videoUrl: "https://www.youtube.com/watch?v=w5gbZmFJaRE", 
      bgImage: "/carmac_bg.jpg",
      logoImage: "/carmac_logo.png", 
      DefaultLogo: CarmacLogo
    },
    {
      id: "fantini",
      name: "Fantini Group",
      industry: t.partners.fantini_ind,
      description: t.partners.fantini_desc,
      url: "https://www.fantinispa.it",
      videoUrl: "https://www.youtube.com/watch?v=5WEjb1iA6Ac",
      bgImage: "/fantini_bg.jpg",
      logoImage: "/fantini_logo.png",
      DefaultLogo: FantiniLogo
    }
  ];

  return (
    <div className="bg-white">
      {/* Section Header */}
      <div className="py-16 text-center bg-gray-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4">
          <span className="text-sisc-accent font-bold tracking-wider uppercase text-sm border-b-2 border-sisc-accent pb-1">{t.partners.label}</span>
          <h2 className="text-3xl md:text-4xl font-bold text-sisc-primary mt-4">{t.partners.title}</h2>
          <p className="mt-4 text-gray-500 max-w-2xl mx-auto">
            {t.partners.subtitle}
          </p>
        </div>
      </div>

      {/* Partners List */}
      <div className="flex flex-col">
        {partners.map((partner, index) => (
          <div key={partner.id} className="relative py-16 overflow-hidden border-b border-gray-800">
            
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
              <img 
                src={partner.bgImage} 
                alt={`${partner.name} background`} 
                className="w-full h-full object-cover transition-transform duration-1000 hover:scale-105"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                  const parent = e.currentTarget.parentElement;
                  if (parent) parent.style.backgroundColor = '#1a202c'; 
                }}
              />
              
              {/* Overlay Opacity 20% (très clair) */}
              <div className="absolute inset-0 bg-sisc-primary/20 mix-blend-multiply"></div>
              
              {/* Dégradé léger pour lisibilité texte */}
              <div className="absolute inset-0 bg-gradient-to-r from-sisc-primary/80 via-sisc-primary/40 to-transparent"></div>
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className={`flex flex-col ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-12 lg:gap-20 items-center`}>
                
                {/* Video / Media Section (40%) */}
                <div className="w-full lg:w-5/12">
                  <div className="relative rounded-xl overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.5)] border border-white/20 bg-black aspect-video group max-w-lg mx-auto lg:max-w-none hover:border-red-500/50 transition-colors">
                    <VideoPlayer videoUrl={partner.videoUrl} title={partner.name} />
                  </div>
                </div>

                {/* Info Section (60%) */}
                <div className="w-full lg:w-7/12 space-y-8 text-white">
                  <div>
                    {/* Logo Display */}
                    <div className="mb-6 inline-block">
                      {partner.logoImage ? (
                        <img 
                          src={partner.logoImage} 
                          alt={`Logo ${partner.name}`} 
                          className="h-20 max-h-20 w-auto object-contain"
                          onError={(e) => {
                            e.currentTarget.style.display = 'none';
                            const sibling = e.currentTarget.nextElementSibling;
                            if (sibling) sibling.classList.remove('hidden');
                          }}
                        />
                      ) : (
                        <partner.DefaultLogo className="h-20 w-auto" />
                      )}
                      
                      {/* Logo SVG de secours */}
                      {partner.logoImage && (
                        <partner.DefaultLogo className="h-20 w-auto hidden" /> 
                      )}
                    </div>
                    
                    <h4 className="text-xl font-bold text-sisc-accent mb-2 flex items-center gap-2">
                      <span className="w-8 h-0.5 bg-sisc-accent inline-block"></span>
                      {partner.industry}
                    </h4>
                    <h3 className="text-3xl lg:text-4xl font-bold text-white mb-6">{partner.name}</h3>
                  </div>
                  
                  <p className="text-gray-200 text-lg leading-relaxed border-l-2 border-white/20 pl-6 drop-shadow-md">
                    {partner.description}
                  </p>
                  
                  <div className="pt-4">
                    <a 
                      href={partner.url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-3 px-8 py-4 bg-white/10 hover:bg-white hover:text-sisc-primary text-white font-bold rounded-lg border border-white/30 transition-all duration-300 backdrop-blur-sm shadow-lg hover:shadow-sisc-accent/50"
                    >
                      {t.partners.btn}
                      <ExternalLink className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                    </a>
                  </div>
                </div>

              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Partners;