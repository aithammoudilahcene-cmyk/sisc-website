import React, { useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { ProjectItem } from '../types';
import { useLanguage } from '../contexts/LanguageContext';

const Portfolio: React.FC = () => {
  const { t } = useLanguage();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const projects: ProjectItem[] = [
    {
      id: '1',
      title: t.portfolio.p1_title,
      client: t.portfolio.p1_client,
      description: t.portfolio.p1_desc,
      result: t.portfolio.p1_res,
      imageUrl: 'https://picsum.photos/id/1070/800/600'
    },
    {
      id: '2',
      title: t.portfolio.p2_title,
      client: t.portfolio.p2_client,
      description: t.portfolio.p2_desc,
      result: t.portfolio.p2_res,
      imageUrl: 'https://picsum.photos/id/143/800/600'
    },
    {
      id: '3',
      title: t.portfolio.p3_title,
      client: t.portfolio.p3_client,
      description: t.portfolio.p3_desc,
      result: t.portfolio.p3_res,
      imageUrl: 'https://picsum.photos/id/180/800/600'
    }
  ];

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    // Récupération des données du formulaire via FormData
    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get('name'),
      email: formData.get('email'),
      company: formData.get('company'),
      message: formData.get('message')
    };

    // Construction du sujet et du corps de l'email
    const subject = `SISC - Demande de Consultation : ${data.company}`;
    const body = `Nouvelle demande via le site web SISC :\n\nNom: ${data.name}\nEmail: ${data.email}\nEntreprise: ${data.company}\n\nMessage:\n${data.message}`;

    // Création du lien mailto et ouverture du client mail
    const mailtoLink = `mailto:info@siscgroupe.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoLink;

    // Fermeture de la modale
    setIsModalOpen(false);
  };

  return (
    <div className="animate-fade-in bg-sisc-light min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-sisc-accent font-bold tracking-wider uppercase text-sm border-b-2 border-sisc-accent pb-1">{t.portfolio.label}</span>
          <h2 className="text-3xl md:text-5xl font-bold text-sisc-primary mt-6">{t.portfolio.title}</h2>
          <p className="mt-4 text-xl text-gray-500 max-w-2xl mx-auto">
            {t.portfolio.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div key={project.id} className="group bg-white overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 flex flex-col border border-gray-200 rounded-xl">
              <div className="relative h-56 overflow-hidden">
                <div className="absolute inset-0 bg-sisc-primary/40 group-hover:bg-transparent transition-colors z-10"></div>
                <img 
                  src={project.imageUrl} 
                  alt={project.title} 
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 filter grayscale group-hover:grayscale-0"
                />
              </div>
              <div className="p-8 flex-1 flex flex-col">
                <div className="text-xs font-bold text-sisc-secondary uppercase mb-3 tracking-wide">{project.client}</div>
                <h3 className="text-xl font-bold text-sisc-primary mb-4 group-hover:text-sisc-secondary transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-6 flex-1 border-l-2 border-gray-100 pl-4">
                  {project.description}
                </p>
                <div className="mt-auto">
                  <div className="flex justify-between items-end bg-gray-50 p-4 border border-gray-100 rounded-lg">
                    <div>
                      <span className="block text-xs text-gray-400 font-semibold uppercase">{t.portfolio.result_label}</span>
                      <span className="font-bold text-sisc-primary">{project.result}</span>
                    </div>
                    <button className="text-sisc-accent group-hover:translate-x-1 transition-transform">
                      <ArrowUpRight className="h-6 w-6" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to action for portfolio */}
        <div className="mt-20 bg-sisc-primary p-12 md:p-16 text-center relative overflow-hidden rounded-2xl shadow-2xl">
          {/* Grid pattern overlay */}
          <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
          <div className="absolute top-0 right-0 w-64 h-64 bg-sisc-accent opacity-20 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2"></div>
          
          <div className="relative z-10">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-6">{t.portfolio.cta_title}</h3>
            <p className="text-gray-300 mb-10 max-w-xl mx-auto text-lg">
              {t.portfolio.cta_desc}
            </p>
            <button 
              onClick={() => setIsModalOpen(true)}
              className="bg-sisc-accent text-white font-bold py-4 px-10 hover:bg-white hover:text-sisc-primary transition-all shadow-lg border-2 border-transparent hover:border-white rounded-lg"
            >
              {t.portfolio.cta_btn}
            </button>
          </div>
        </div>
      </div>

      {/* CONSULTATION MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-sisc-primary/80 backdrop-blur-sm transition-opacity"
            onClick={() => setIsModalOpen(false)}
          ></div>
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg p-8 animate-fade-in border border-gray-200">
            <button 
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors p-1"
            >
              <X className="h-6 w-6" />
            </button>
            
            <div className="mb-6">
              <h3 className="text-2xl font-bold text-sisc-primary mb-2">{t.portfolio.modal.title}</h3>
              <p className="text-gray-500 text-sm">{t.portfolio.modal.subtitle}</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">{t.portfolio.modal.name}</label>
                <input name="name" type="text" required className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-sisc-accent focus:border-transparent outline-none bg-gray-50" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">{t.portfolio.modal.email}</label>
                <input name="email" type="email" required className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-sisc-accent focus:border-transparent outline-none bg-gray-50" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">{t.portfolio.modal.company}</label>
                <input name="company" type="text" className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-sisc-accent focus:border-transparent outline-none bg-gray-50" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">{t.portfolio.modal.message}</label>
                <textarea name="message" required rows={3} className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-sisc-accent focus:border-transparent outline-none bg-gray-50"></textarea>
              </div>

              <div className="flex gap-3 pt-2">
                <button 
                  type="button" 
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-50 transition-colors"
                >
                  {t.portfolio.modal.cancel}
                </button>
                <button 
                  type="submit" 
                  className="flex-1 px-4 py-3 bg-sisc-accent text-white font-bold rounded-lg hover:bg-sisc-primary transition-colors shadow-md"
                >
                  {t.portfolio.modal.submit}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Portfolio;