import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import Contact from './components/Contact';
import Partners from './components/Partners';
import Footer from './components/Footer';
import { PageView } from './types';
import { LanguageProvider, useLanguage } from './contexts/LanguageContext';

const AppContent = () => {
  const { t } = useLanguage();

  // Fonction pour déterminer la page active en fonction de l'URL (#hash)
  const getPageFromHash = (): PageView => {
    // Récupère le hash sans le # (ex: "services")
    const hash = window.location.hash.replace('#', '');
    
    // Vérifie si ce hash correspond à une page valide de notre site
    const isValidPage = Object.values(PageView).includes(hash as PageView);
    
    // Si oui on retourne la page, sinon par défaut on va à l'accueil
    return isValidPage ? (hash as PageView) : PageView.HOME;
  };

  // Initialise l'état avec la page courante de l'URL
  const [currentPage, setCurrentPage] = useState<PageView>(getPageFromHash);

  // 1. Écoute les changements manuels d'URL (ex: Boutons Précédent/Suivant du navigateur)
  useEffect(() => {
    const handleHashChange = () => {
      setCurrentPage(getPageFromHash());
    };
    
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // 2. Met à jour l'URL et scroll en haut quand on change de page via le menu
  useEffect(() => {
    const currentHash = window.location.hash.replace('#', '');
    
    // Ne met à jour le hash que s'il est différent pour éviter les boucles
    if (currentHash !== currentPage) {
      window.location.hash = currentPage;
    }
    
    // Remonte en haut de page à chaque changement
    window.scrollTo(0, 0);
  }, [currentPage]);

  const renderContent = () => {
    switch (currentPage) {
      case PageView.HOME:
        return (
          <>
            <Hero onNavigate={setCurrentPage} />
            <div className="py-16 bg-white border-b border-gray-100">
               <div className="max-w-7xl mx-auto px-4 text-center">
                  <h3 className="text-2xl font-bold text-sisc-primary mb-4">{t.home_expertise.title}</h3>
                  <p className="text-gray-600 mb-8 max-w-2xl mx-auto">{t.home_expertise.desc}</p>
                  <button onClick={() => setCurrentPage(PageView.SERVICES)} className="text-sisc-accent font-bold hover:text-sisc-primary underline underline-offset-4 decoration-2 transition-all">{t.home_expertise.link}</button>
               </div>
            </div>
            {/* Partners Section */}
            <Partners />
          </>
        );
      case PageView.ABOUT:
        return <About />;
      case PageView.SERVICES:
        return <Services />;
      case PageView.PROJECTS:
        return <Portfolio />;
      case PageView.CONTACT:
        return <Contact />;
      default:
        return <Hero onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans text-gray-900 bg-white selection:bg-sisc-accent selection:text-white">
      <Navbar currentPage={currentPage} onNavigate={setCurrentPage} />
      
      <main className="flex-grow">
        {renderContent()}
      </main>

      <Footer onNavigate={setCurrentPage} />
    </div>
  );
};

function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}

export default App;