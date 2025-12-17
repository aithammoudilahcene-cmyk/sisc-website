import React from 'react';
import { Mail, Phone, MapPin, Globe, Send, MessageCircle } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { SiscLogo } from './Navbar'; // Réutilisation du logo de la Navbar

const Contact: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="animate-fade-in bg-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-sisc-primary mb-4">{t.contact.title}</h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            {t.contact.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Info Side */}
          <div className="space-y-8">
            <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-lg relative overflow-hidden group hover:shadow-xl transition-all">
              <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
                <SiscLogo className="h-32 w-32" />
              </div>
              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-8">
                  <SiscLogo className="h-12 w-12" />
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 leading-none">SISC</h3>
                    <p className="text-xs text-sisc-secondary font-bold uppercase tracking-wider mt-1">Smart Industrial Systems & Consulting</p>
                  </div>
                </div>
                
                <div className="space-y-6">
                  <div className="flex items-start gap-4 group/item">
                    <div className="bg-blue-50 p-3 rounded-full text-sisc-primary group-hover/item:bg-sisc-primary group-hover/item:text-white transition-colors">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900 text-sm uppercase tracking-wide mb-1">{t.contact.address_label}</p>
                      <p className="text-gray-600">6351 blv. Joseph-Renaud<br />H1K 3T7, CANADA</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 group/item">
                    <div className="bg-green-50 p-3 rounded-full text-sisc-accent group-hover/item:bg-sisc-accent group-hover/item:text-white transition-colors">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900 text-sm uppercase tracking-wide mb-1">Email</p>
                      <a href="mailto:info@siscgroupe.com" className="text-gray-600 hover:text-sisc-accent transition-colors font-medium">
                        info@siscgroupe.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 group/item">
                    <div className="bg-blue-50 p-3 rounded-full text-sisc-primary group-hover/item:bg-sisc-primary group-hover/item:text-white transition-colors">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900 text-sm uppercase tracking-wide mb-1">{t.contact.phone_label}</p>
                      <a href="tel:+14385099110" className="text-gray-600 hover:text-sisc-primary transition-colors font-medium">
                        +1 438 509 9110
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 group/item">
                    <div className="bg-green-50 p-3 rounded-full text-green-600 group-hover/item:bg-green-600 group-hover/item:text-white transition-colors">
                      <MessageCircle className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900 text-sm uppercase tracking-wide mb-1">{t.contact.whatsapp_label}</p>
                      <a href="https://wa.me/14385099110" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-green-600 transition-colors font-medium">
                        +1 438 509 9110
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 group/item">
                    <div className="bg-cyan-50 p-3 rounded-full text-sisc-secondary group-hover/item:bg-sisc-secondary group-hover/item:text-white transition-colors">
                      <Globe className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900 text-sm uppercase tracking-wide mb-1">{t.contact.website_label}</p>
                      <a href="https://www.siscgroupe.com" className="text-gray-600 hover:text-sisc-secondary transition-colors font-medium">
                        www.siscgroupe.com
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Map */}
            <div className="h-80 bg-gray-200 rounded-2xl overflow-hidden shadow-lg border border-gray-200 relative group">
               <iframe 
                width="100%" 
                height="100%" 
                frameBorder="0" 
                scrolling="no" 
                src="https://maps.google.com/maps?q=6351+blv.+Joseph-Renaud+H1K+3T7+CANADA&t=&z=15&ie=UTF8&iwloc=&output=embed" 
                title="SISC Location"
                className="filter grayscale-[20%] group-hover:grayscale-0 transition-all duration-500"
               ></iframe>
            </div>
          </div>

          {/* Form Side */}
          <div className="bg-white p-8 md:p-10 rounded-2xl shadow-xl border border-gray-100">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">{t.contact.form_title}</h3>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{t.contact.name_label}</label>
                  <input type="text" className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-sisc-primary focus:border-transparent transition-all outline-none" placeholder={t.contact.name_ph} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                  <input type="email" className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-sisc-primary focus:border-transparent transition-all outline-none" placeholder={t.contact.email_ph} />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">{t.contact.subject_label}</label>
                <select className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-sisc-primary focus:border-transparent transition-all outline-none">
                  {t.contact.options.map((opt: string, idx: number) => (
                    <option key={idx}>{opt}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">{t.contact.msg_label}</label>
                <textarea rows={4} className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-sisc-primary focus:border-transparent transition-all outline-none" placeholder={t.contact.msg_ph}></textarea>
              </div>

              <button type="submit" className="w-full bg-sisc-primary text-white font-bold py-4 rounded-lg hover:bg-blue-900 transition-all flex items-center justify-center gap-2 shadow-lg transform active:scale-[0.98]">
                {t.contact.btn_send} <Send className="h-5 w-5" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;