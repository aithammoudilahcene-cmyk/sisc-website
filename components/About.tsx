import React from 'react';
import { Target, Eye, ShieldCheck, Award } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const About: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="animate-fade-in">
      {/* Header */}
      <div className="bg-sisc-light py-16 md:py-24 border-b border-gray-200 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-sisc-primary mb-6">{t.about.header_title}</h2>
          <p className="max-w-3xl mx-auto text-lg text-gray-600 leading-relaxed">
            <span className="font-bold text-sisc-primary">SISC</span> {t.about.header_desc_1} 
            {t.about.header_desc_2}
          </p>
        </div>
      </div>

      {/* Values Grid */}
      <div className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 border border-gray-100 shadow-xl hover:-translate-y-2 transition-transform duration-300 relative overflow-hidden group rounded-xl">
              <div className="absolute top-0 left-0 w-full h-1 bg-sisc-primary"></div>
              <div className="bg-blue-50 w-16 h-16 flex items-center justify-center mb-6 group-hover:bg-sisc-primary transition-colors rounded-lg">
                <Target className="h-8 w-8 text-sisc-primary group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">{t.about.mission_title}</h3>
              <p className="text-gray-600">
                {t.about.mission_desc}
              </p>
            </div>
            
            <div className="bg-white p-8 border border-gray-100 shadow-xl hover:-translate-y-2 transition-transform duration-300 relative overflow-hidden group rounded-xl">
              <div className="absolute top-0 left-0 w-full h-1 bg-sisc-secondary"></div>
              <div className="bg-cyan-50 w-16 h-16 flex items-center justify-center mb-6 group-hover:bg-sisc-secondary transition-colors rounded-lg">
                <Eye className="h-8 w-8 text-sisc-secondary group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">{t.about.vision_title}</h3>
              <p className="text-gray-600">
                {t.about.vision_desc}
              </p>
            </div>

            <div className="bg-white p-8 border border-gray-100 shadow-xl hover:-translate-y-2 transition-transform duration-300 relative overflow-hidden group rounded-xl">
              <div className="absolute top-0 left-0 w-full h-1 bg-sisc-accent"></div>
              <div className="bg-green-50 w-16 h-16 flex items-center justify-center mb-6 group-hover:bg-sisc-accent transition-colors rounded-lg">
                <ShieldCheck className="h-8 w-8 text-sisc-accent group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">{t.about.values_title}</h3>
              <p className="text-gray-600">
                {t.about.values_desc}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Team / Leadership Section */}
      <div className="py-16 md:py-24 bg-sisc-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center gap-12 bg-white p-8 md:p-12 shadow-2xl border border-gray-100 rounded-2xl">
            <div className="w-full md:w-1/3 flex justify-center">
              <div className="relative">
                <div className="absolute inset-0 bg-sisc-accent rounded-xl opacity-20 transform translate-x-4 translate-y-4"></div>
                <img 
                  src="https://picsum.photos/id/1025/400/400" 
                  alt="Ait Hammoudi Lahcène" 
                  className="relative w-64 h-64 object-cover border-4 border-white shadow-lg rounded-xl"
                />
                <div className="absolute -bottom-4 -left-4 bg-sisc-primary p-3 shadow-md text-white rounded-lg">
                  <Award className="h-6 w-6" />
                </div>
              </div>
            </div>
            <div className="w-full md:w-2/3">
              <div className="uppercase tracking-wide text-sm text-sisc-accent font-bold mb-2">{t.about.leader_title}</div>
              <h3 className="text-3xl font-bold text-sisc-primary mb-2">SISC Groupe</h3>
              <p className="text-lg text-gray-500 font-medium mb-6">{t.about.leader_role}</p>
              <p className="text-gray-600 mb-8 leading-relaxed text-lg">
                {t.about.leader_bio}
              </p>
              
              <div className="flex flex-wrap gap-3">
                 <span className="px-4 py-2 bg-sisc-primary text-white text-sm font-semibold rounded-full">{t.about.tags[0]}</span>
                 <span className="px-4 py-2 bg-white text-sisc-secondary border border-sisc-secondary text-sm font-semibold rounded-full">{t.about.tags[1]}</span>
                 <span className="px-4 py-2 bg-sisc-accent text-white text-sm font-semibold rounded-full">{t.about.tags[2]}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;