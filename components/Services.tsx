import React from 'react';
import { Factory, Lightbulb, Settings, Network, BarChart3, Users } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const Services: React.FC = () => {
  const { t } = useLanguage();

  const services = [
    {
      id: 'industrial',
      title: t.services.s1_title,
      description: t.services.s1_desc,
      icon: <Factory className="h-10 w-10 text-white" />,
      features: t.services.s1_features,
      color: 'bg-sisc-primary',
      borderColor: 'border-sisc-primary'
    },
    {
      id: 'consulting',
      title: t.services.s2_title,
      description: t.services.s2_desc,
      icon: <Lightbulb className="h-10 w-10 text-white" />,
      features: t.services.s2_features,
      color: 'bg-sisc-accent', // Vert
      borderColor: 'border-sisc-accent'
    },
    {
      id: 'integration',
      title: t.services.s3_title,
      description: t.services.s3_desc,
      icon: <Settings className="h-10 w-10 text-white" />,
      features: t.services.s3_features,
      color: 'bg-sisc-secondary', // Cyan
      borderColor: 'border-sisc-secondary'
    }
  ];

  return (
    <div className="animate-fade-in bg-white pb-20">
      {/* Header */}
      <div className="bg-sisc-primary py-24 text-center relative overflow-hidden">
        {/* Abstract shapes */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-sisc-secondary opacity-20 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-sisc-accent opacity-20 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2"></div>
        
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 relative z-10">{t.services.main_title}</h2>
        <p className="text-gray-300 max-w-2xl mx-auto px-4 text-lg relative z-10">
          {t.services.main_subtitle}
        </p>
      </div>

      {/* Main Services */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <div key={service.id} className={`bg-white shadow-xl hover:shadow-2xl transition-all duration-300 flex flex-col h-full border-t-4 ${service.borderColor} group`}>
              <div className="bg-white p-8 pb-0">
                <div className={`${service.color} w-20 h-20 flex items-center justify-center mb-6 shadow-lg rounded-lg transform group-hover:-translate-y-1 transition-transform`}>
                  {service.icon}
                </div>
              </div>
              <div className="p-8 pt-2 flex-1 flex flex-col">
                <h3 className="text-2xl font-bold text-sisc-primary mb-4">{service.title}</h3>
                <p className="text-gray-600 mb-8 flex-1 leading-relaxed">{service.description}</p>
                
                <ul className="space-y-3 mt-auto">
                  {service.features.map((feature: string, idx: number) => (
                    <li key={idx} className="flex items-center text-sm text-gray-700 bg-gray-50 p-3 border-l-2 border-gray-200 group-hover:border-gray-300 transition-colors">
                      <div className={`w-1.5 h-1.5 rounded-full mr-3 ${service.borderColor.replace('border-', 'bg-')}`}></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Additional Features Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-24">
        <div className="text-center mb-16">
          <h3 className="text-3xl font-bold text-sisc-primary">{t.services.cta_why}</h3>
          <div className="w-24 h-1 bg-sisc-accent mx-auto mt-4 rounded-full"></div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="p-8 border border-gray-100 bg-gray-50 hover:bg-white transition-colors rounded-xl">
            <div className="w-16 h-16 mx-auto bg-white border border-gray-200 flex items-center justify-center mb-6 text-sisc-secondary shadow-sm rounded-full">
              <Network className="h-8 w-8" />
            </div>
            <h4 className="text-lg font-bold mb-3 text-sisc-primary">{t.services.feat1_title}</h4>
            <p className="text-gray-500">{t.services.feat1_desc}</p>
          </div>
          <div className="p-8 border border-gray-100 bg-gray-50 hover:bg-white transition-colors rounded-xl">
            <div className="w-16 h-16 mx-auto bg-white border border-gray-200 flex items-center justify-center mb-6 text-sisc-primary shadow-sm rounded-full">
              <BarChart3 className="h-8 w-8" />
            </div>
            <h4 className="text-lg font-bold mb-3 text-sisc-primary">{t.services.feat2_title}</h4>
            <p className="text-gray-500">{t.services.feat2_desc}</p>
          </div>
          <div className="p-8 border border-gray-100 bg-gray-50 hover:bg-white transition-colors rounded-xl">
            <div className="w-16 h-16 mx-auto bg-white border border-gray-200 flex items-center justify-center mb-6 text-sisc-accent shadow-sm rounded-full">
              <Users className="h-8 w-8" />
            </div>
            <h4 className="text-lg font-bold mb-3 text-sisc-primary">{t.services.feat3_title}</h4>
            <p className="text-gray-500">{t.services.feat3_desc}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;