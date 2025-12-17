import React, { createContext, useState, useContext, ReactNode } from 'react';

type Language = 'fr' | 'en' | 'it';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: any; // Translation object
}

const translations = {
  fr: {
    nav: {
      home: 'Accueil',
      about: 'À Propos',
      services: 'Services',
      projects: 'Projets',
      contact: 'Contact',
      cta: 'Contactez-nous'
    },
    hero: {
      tagline: 'Smart Industrial Systems & Consulting',
      title_prefix: "L'Excellence en",
      title_suffix: "Systèmes Industriels",
      description: "SISC accompagne les entreprises dans leur transformation technologique. Nous combinons expertise technique et vision stratégique pour optimiser vos performances industrielles.",
      btn_services: "Découvrir nos services",
      btn_contact: "Contactez-nous",
      badges: ["Consulting Stratégique", "Intégration Systèmes", "Innovation Industrielle"]
    },
    about: {
      header_title: "Qui Sommes-Nous ?",
      header_desc_1: "(Smart Industrial Systems & Consulting) est une entreprise innovante dédiée à l'optimisation des performances industrielles.",
      header_desc_2: "Nous combinons expertise technique et vision stratégique pour propulser nos clients vers l'industrie 4.0.",
      mission_title: "Notre Mission",
      mission_desc: "Fournir des solutions technologiques robustes et intelligentes qui répondent aux défis complexes de l'industrie moderne, tout en maximisant le retour sur investissement.",
      vision_title: "Notre Vision",
      vision_desc: "Devenir la référence au Canada dans l'intégration de systèmes industriels intelligents, en favorisant une approche durable et axée sur l'humain.",
      values_title: "Nos Valeurs",
      values_desc: "Excellence, Intégrité et Innovation. Nous nous engageons à maintenir les plus hauts standards de qualité dans chaque projet que nous entreprenons.",
      leader_title: "Leadership",
      leader_role: "Operations Manager",
      leader_bio: "Avec une solide expérience dans la gestion de projets industrialiens et le conseil stratégique, une équipe dirige SISC avec une vision claire : apporter une valeur ajoutée tangible à chaque client. Son expertise couvre l'automatisation, l'optimisation des processus et la gestion du changement technologique.",
      tags: ["Gestion de Projet", "Stratégie Industrielle", "Innovation"]
    },
    services: {
      main_title: "Nos Domaines d'Expertise",
      main_subtitle: "Des solutions sur mesure pour répondre aux exigences de l'industrie de demain.",
      cta_why: "Pourquoi Choisir SISC ?",
      s1_title: "Systèmes Industriels",
      s1_desc: "Conception, installation et maintenance de systèmes industriels automatisés. Nous optimisons vos chaînes de production pour une efficacité maximale.",
      s1_features: ['Automatisation & Contrôle', 'Maintenance Prédictive', 'Robotique Industrielle', 'IoT Industriel (IIoT)'],
      s2_title: "Conseil & Stratégie",
      s2_desc: "Accompagnement stratégique pour vos projets de transformation numérique. Nous analysons vos besoins pour proposer les solutions les plus adaptées.",
      s2_features: ['Audit de Performance', 'Gestion du Changement', 'Optimisation des Processus', 'Études de Faisabilité'],
      s3_title: "Intégration de Solutions",
      s3_desc: "Mise en œuvre transparente de nouvelles technologies au sein de votre infrastructure existante. Nous assurons la compatibilité et la performance.",
      s3_features: ['ERP & MES', 'Intégration Logicielle', 'Cybersécurité Industrielle', 'Formation des Équipes'],
      feat1_title: "Approche Globale",
      feat1_desc: "De l'analyse initiale à la mise en œuvre finale, nous gérons l'ensemble du cycle de vie du projet.",
      feat2_title: "Résultats Mesurables",
      feat2_desc: "Nous nous concentrons sur des KPI clairs pour garantir un retour sur investissement tangible.",
      feat3_title: "Partenariat Durable",
      feat3_desc: "Nous construisons des relations de confiance à long terme avec nos clients."
    },
    portfolio: {
      label: "Nos Réalisations",
      title: "Projets Récents",
      subtitle: "Découvrez comment nous transformons les défis industriels en opportunités de croissance.",
      p1_title: "Modernisation Ligne d'Assemblage",
      p1_client: "Secteur Automobile",
      p1_desc: "Remplacement des automates obsolètes et intégration d'un système de supervision SCADA moderne.",
      p1_res: "+25% de productivité",
      p2_title: "Audit Énergétique Industriel",
      p2_client: "Manufacture Plastique",
      p2_desc: "Analyse complète de la consommation électrique et mise en place de capteurs IoT pour le monitoring.",
      p2_res: "-15% de coûts énergétiques",
      p3_title: "Digitalisation des Stocks",
      p3_client: "Logistique & Distribution",
      p3_desc: "Déploiement d'un ERP personnalisé pour la gestion des stocks en temps réel avec scanners mobiles.",
      p3_res: "Élimination des erreurs de saisie",
      result_label: "Résultat clé",
      cta_title: "Vous avez un projet en tête ?",
      cta_desc: "Discutons de vos enjeux et voyons comment SISC peut vous aider à atteindre vos objectifs.",
      cta_btn: "Demander une consultation",
      modal: {
        title: "Demande de Consultation",
        subtitle: "Remplissez ce formulaire et un expert vous recontactera sous 24h.",
        name: "Nom complet",
        email: "Email professionnel",
        company: "Entreprise",
        message: "Brève description du besoin",
        submit: "Envoyer la demande",
        cancel: "Annuler"
      }
    },
    partners: {
      label: "Alliance Stratégique",
      title: "Nos Partenaires Industriels",
      subtitle: "Nous collaborons avec les leaders mondiaux pour vous offrir les équipements les plus performants.",
      btn: "Découvrir leur expertise",
      scm_desc: "Leader mondial dans la technologie pour l'usinage du bois et des matériaux composites. SCM fornisce solutions industrielles robustes pour les usines modernes.",
      scm_ind: "Machines à bois & Composite",
      carmac_desc: "Spécialiste des installations complètes pour la manutention, le tri et le traitement du bois. Une ingénierie de précision pour la logistique industrielle.",
      carmac_ind: "Industrie du Bois & Logistique",
      fantini_desc: "Technologies de pointe et scies à chaîne pour l'extraction de pierre naturelle et marbre. L'excellence italienne au service des carrières.",
      fantini_ind: "Extraction de Marbre & Pierre"
    },
    contact: {
      title: "Contactez-Nous",
      subtitle: "Prêt à démarrer votre transformation ? Notre équipe est à votre écoute pour répondre à toutes vos questions.",
      address_label: "Adresse",
      phone_label: "Téléphone",
      website_label: "Site Web",
      whatsapp_label: "WhatsApp",
      form_title: "Envoyez-nous un message",
      name_label: "Nom complet",
      name_ph: "Votre nom",
      email_ph: "votre@email.com",
      subject_label: "Sujet",
      options: ["Demande de devis", "Information Services", "Partenariat", "Autre"],
      msg_label: "Message",
      msg_ph: "Décrivez votre projet...",
      btn_send: "Envoyer le message"
    },
    footer: {
      desc: "Votre partenaire de confiance pour l'ingénierie moderne et l'optimisation industrielle. Expertise en consulting et intégration de systèmes.",
      nav_title: "Navigation",
      contact_title: "Coordonnées",
      rights: "Tous droits réservés.",
      legal: "Mentions Légales",
      privacy: "Confidentialité"
    },
    home_expertise: {
      title: "Notre Expertise",
      desc: "SISC offre une gamme complète de services pour moderniser votre infrastructure industrielle.",
      link: "Voir tous nos services"
    }
  },
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      services: 'Services',
      projects: 'Projects',
      contact: 'Contact',
      cta: 'Contact Us'
    },
    hero: {
      tagline: 'Smart Industrial Systems & Consulting',
      title_prefix: "Excellence in",
      title_suffix: "Industrial Systems",
      description: "SISC supports companies in their technological transformation. We combine technical expertise and strategic vision to optimize your industrial performance.",
      btn_services: "Discover our services",
      btn_contact: "Contact us",
      badges: ["Strategic Consulting", "Systems Integration", "Industrial Innovation"]
    },
    about: {
      header_title: "Who Are We?",
      header_desc_1: "(Smart Industrial Systems & Consulting) is an innovative company dedicated to optimizing industrial performance.",
      header_desc_2: "We combine technical expertise and strategic vision to propel our clients towards Industry 4.0.",
      mission_title: "Our Mission",
      mission_desc: "To provide robust and intelligent technological solutions that meet the complex challenges of modern industry, while maximizing return on investment.",
      vision_title: "Our Vision",
      vision_desc: "To become the reference in Canada for the integration of intelligent industrial systems, fostering a sustainable and human-centric approach.",
      values_title: "Our Values",
      values_desc: "Excellence, Integrity, and Innovation. We are committed to maintaining the highest quality standards in every project we undertake.",
      leader_title: "Leadership",
      leader_role: "Operations Manager",
      leader_bio: "With solid experience in industrial project management and strategic consulting, our leadership guides SISC with a clear vision: to bring tangible value to every client. Expertise covers automation, process optimization, and technological change management.",
      tags: ["Project Management", "Industrial Strategy", "Innovation"]
    },
    services: {
      main_title: "Our Areas of Expertise",
      main_subtitle: "Tailor-made solutions to meet the requirements of tomorrow's industry.",
      cta_why: "Why Choose SISC?",
      s1_title: "Industrial Systems",
      s1_desc: "Design, installation, and maintenance of automated industrial systems. We optimize your production lines for maximum efficiency.",
      s1_features: ['Automation & Control', 'Predictive Maintenance', 'Industrial Robotics', 'Industrial IoT (IIoT)'],
      s2_title: "Consulting & Strategy",
      s2_desc: "Strategic support for your digital transformation projects. We analyze your needs to propose the most adapted solutions.",
      s2_features: ['Performance Audit', 'Change Management', 'Process Optimization', 'Feasibility Studies'],
      s3_title: "Solutions Integration",
      s3_desc: "Seamless implementation of new technologies within your existing infrastructure. We ensure compatibility and performance.",
      s3_features: ['ERP & MES', 'Software Integration', 'Industrial Cybersecurity', 'Team Training'],
      feat1_title: "Global Approach",
      feat1_desc: "From initial analysis to final implementation, we manage the entire project lifecycle.",
      feat2_title: "Measurable Results",
      feat2_desc: "We focus on clear KPIs to ensure a tangible return on investment.",
      feat3_title: "Sustainable Partnership",
      feat3_desc: "We build long-term relationships of trust with our clients."
    },
    portfolio: {
      label: "Our Achievements",
      title: "Recent Projects",
      subtitle: "Discover how we transform industrial challenges into growth opportunities.",
      p1_title: "Assembly Line Modernization",
      p1_client: "Automotive Sector",
      p1_desc: "Replacement of obsolete PLCs and integration of a modern SCADA supervision system.",
      p1_res: "+25% productivity",
      p2_title: "Industrial Energy Audit",
      p2_client: "Plastic Manufacturing",
      p2_desc: "Complete analysis of electrical consumption and implementation of IoT sensors for monitoring.",
      p2_res: "-15% energy costs",
      p3_title: "Inventory Digitalization",
      p3_client: "Logistics & Distribution",
      p3_desc: "Deployment of a custom ERP for real-time inventory management with mobile scanners.",
      p3_res: "Elimination of entry errors",
      result_label: "Key Result",
      cta_title: "Have a project in mind?",
      cta_desc: "Let's discuss your challenges and see how SISC can help you achieve your goals.",
      cta_btn: "Request a consultation",
      modal: {
        title: "Consultation Request",
        subtitle: "Fill out this form and an expert will contact you within 24h.",
        name: "Full Name",
        email: "Professional Email",
        company: "Company",
        message: "Brief description of need",
        submit: "Submit Request",
        cancel: "Cancel"
      }
    },
    partners: {
      label: "Strategic Alliance",
      title: "Our Industrial Partners",
      subtitle: "We collaborate with world leaders to offer you the most high-performance equipment.",
      btn: "Discover their expertise",
      scm_desc: "World leader in technology for machining wood and composite materials. SCM provides robust industrial solutions for modern factories.",
      scm_ind: "Woodworking & Composites",
      carmac_desc: "Specialist in complete installations for handling, sorting, and processing wood. Precision engineering for industrial logistics.",
      carmac_ind: "Wood Industry & Logistics",
      fantini_desc: "Cutting-edge technologies and chain saws for natural stone and marble extraction. Italian excellence serving quarries.",
      fantini_ind: "Marble & Stone Extraction"
    },
    contact: {
      title: "Contact Us",
      subtitle: "Ready to start your transformation? Our team is at your disposal to answer all your questions.",
      address_label: "Address",
      phone_label: "Phone",
      website_label: "Website",
      whatsapp_label: "WhatsApp",
      form_title: "Send us a message",
      name_label: "Full Name",
      name_ph: "Your Name",
      email_ph: "your@email.com",
      subject_label: "Subject",
      options: ["Quote Request", "Services Information", "Partnership", "Other"],
      msg_label: "Message",
      msg_ph: "Describe your project...",
      btn_send: "Send Message"
    },
    footer: {
      desc: "Your trusted partner for modern engineering and industrial optimization. Expertise in consulting and systems integration.",
      nav_title: "Navigation",
      contact_title: "Contact Info",
      rights: "All rights reserved.",
      legal: "Legal Notice",
      privacy: "Privacy Policy"
    },
    home_expertise: {
      title: "Our Expertise",
      desc: "SISC offers a complete range of services to modernize your industrial infrastructure.",
      link: "See all our services"
    }
  },
  it: {
    nav: {
      home: 'Home',
      about: 'Chi Siamo',
      services: 'Servizi',
      projects: 'Progetti',
      contact: 'Contatti',
      cta: 'Contattaci'
    },
    hero: {
      tagline: 'Smart Industrial Systems & Consulting',
      title_prefix: "L'Eccellenza nei",
      title_suffix: "Sistemi Industriali",
      description: "SISC accompagna le aziende nella loro trasformazione tecnologica. Combiniamo competenza tecnica e visione strategica per ottimizzare le vostre performance industriali.",
      btn_services: "Scopri i nostri servizi",
      btn_contact: "Contattaci",
      badges: ["Consulenza Strategica", "Integrazione Sistemi", "Innovazione Industriale"]
    },
    about: {
      header_title: "Chi Siamo?",
      header_desc_1: "(Smart Industrial Systems & Consulting) è un'azienda innovativa dedicata all'ottimizzazione delle performance industriali.",
      header_desc_2: "Combiniamo competenza tecnica e visione strategica per spingere i nostri clienti verso l'industria 4.0.",
      mission_title: "La Nostra Missione",
      mission_desc: "Fornire soluzioni tecnologiche robuste e intelligenti che rispondano alle sfide complesse dell'industria moderna, massimizzando il ritorno sull'investimento.",
      vision_title: "La Nostra Visione",
      vision_desc: "Diventare il riferimento in Canada per l'integrazione di sistemi industriali intelligenti, favorendo un approccio sostenibile e incentrato sull'uomo.",
      values_title: "I Nostri Valori",
      values_desc: "Eccellenza, Integrità e Innovazione. Ci impegniamo a mantenere i più alti standard di qualità in ogni progetto che intraprendiamo.",
      leader_title: "Leadership",
      leader_role: "Operations Manager",
      leader_bio: "Con una solida esperienza nella gestione di progetti industriali e nella consulenza strategica, il nostro team guida SISC con una visione chiara: apportare un valore aggiunto tangibile a ogni cliente. Le competenze coprono l'automazione, l'ottimizzazione dei processi e la gestione del cambiamento tecnologico.",
      tags: ["Gestione Progetti", "Strategia Industriale", "Innovazione"]
    },
    services: {
      main_title: "Le Nostre Aree di Competenza",
      main_subtitle: "Soluzioni su misura per rispondere alle esigenze dell'industria di domani.",
      cta_why: "Perché Scegliere SISC?",
      s1_title: "Sistemi Industriali",
      s1_desc: "Progettazione, installazione e manutenzione di sistemi industriali automatizzati. Ottimizziamo le vostre linee di produzione per la massima efficienza.",
      s1_features: ['Automazione & Controllo', 'Manutenzione Predittiva', 'Robotica Industriale', 'IoT Industriale (IIoT)'],
      s2_title: "Consulenza & Strategia",
      s2_desc: "Supporto strategico per i vostri progetti di trasformazione digitale. Analizziamo le vostre esigenze per proporre le soluzioni più adatte.",
      s2_features: ['Audit delle Prestazioni', 'Gestione del Cambiamento', 'Ottimizzazione dei Processi', 'Studi di Fattibilità'],
      s3_title: "Integrazione di Soluzioni",
      s3_desc: "Implementazione trasparente di nuove tecnologie all'interno della vostra infrastruttura esistente. Garantiamo compatibilità e prestazioni.",
      s3_features: ['ERP & MES', 'Integrazione Software', 'Sicurezza Informatica Industriale', 'Formazione Team'],
      feat1_title: "Approche Globale",
      feat1_desc: "Dall'analisi iniziale all'implementazione finale, gestiamo l'intero ciclo di vita del progetto.",
      feat2_title: "Risultati Misurabili",
      feat2_desc: "Ci concentriamo su KPI chiari per garantire un ritorno sull'investimento tangibile.",
      feat3_title: "Partnership Sostenibile",
      feat3_desc: "Costruiamo relazioni di fiducia a lungo termine con i nostri clienti."
    },
    portfolio: {
      label: "I Nostri Risultati",
      title: "Progetti Recenti",
      subtitle: "Scoprite come trasformiamo le sfide industriali in opportunità di crescita.",
      p1_title: "Modernizzazione Linea di Assemblaggio",
      p1_client: "Settore Automotive",
      p1_desc: "Sostituzione di PLC obsoleti e integrazione di un moderno sistema di supervisione SCADA.",
      p1_res: "+25% di produttività",
      p2_title: "Audit Energetico Industriale",
      p2_client: "Manifattura Plastica",
      p2_desc: "Analisi completa del consumo elettrico e implementazione di sensori IoT per il monitoraggio.",
      p2_res: "-15% costi energetici",
      p3_title: "Digitalizzazione Magazzino",
      p3_client: "Logistica & Distribuzione",
      p3_desc: "Implementazione di un ERP personalizzato per la gestione delle scorte in tempo reale con scanner mobili.",
      p3_res: "Eliminazione errori inserimento",
      result_label: "Risultato chiave",
      cta_title: "Hai un progetto in mente?",
      cta_desc: "Discutiamo delle vostre sfide e vediamo come SISC può aiutarvi a raggiungere i vostri obiettivi.",
      cta_btn: "Richiedi una consulenza",
      modal: {
        title: "Richiesta di Consulenza",
        subtitle: "Compila questo modulo e un esperto ti contatterà entro 24 ore.",
        name: "Nome completo",
        email: "Email professionale",
        company: "Azienda",
        message: "Breve descrizione della necessità",
        submit: "Invia richiesta",
        cancel: "Annulla"
      }
    },
    partners: {
      label: "Alleanza Strategica",
      title: "I Nostri Partner Industriali",
      subtitle: "Collaboriamo con i leader mondiali per offrirvi le attrezzature più performanti.",
      btn: "Scopri la loro competenza",
      scm_desc: "Leader mondial nella tecnologia per la lavorazione del legno e dei materiali compositi. SCM fornisce soluzioni industriali robuste per le fabbriche moderne.",
      scm_ind: "Macchine per Legno & Compositi",
      carmac_desc: "Specialista in impianti completi per la movimentazione, lo smistamento e il trattamento del legno. Ingegneria di precisione per la logistica industriale.",
      carmac_ind: "Industria del Legno & Logistica",
      fantini_desc: "Tecnologie all'avanguardia e segatrici a catena per l'estrazione di pietra naturale e marmo. L'eccellenza italiana al servizio delle cave.",
      fantini_ind: "Estrazione Marmo & Pietra"
    },
    contact: {
      title: "Contattaci",
      subtitle: "Pronti a iniziare la vostra trasformazione? Il nostro team è a vostra disposizione per rispondere a tutte le vostre domande.",
      address_label: "Indirizzo",
      phone_label: "Telefono",
      website_label: "Sito Web",
      whatsapp_label: "WhatsApp",
      form_title: "Inviaci un messaggio",
      name_label: "Nome completo",
      name_ph: "Il tuo nome",
      email_ph: "tua@email.com",
      subject_label: "Oggetto",
      options: ["Richiesta preventivo", "Informazioni Servizi", "Partnership", "Altro"],
      msg_label: "Messaggio",
      msg_ph: "Descrivi il tuo progetto...",
      btn_send: "Invia messaggio"
    },
    footer: {
      desc: "Il vostro partner di fiducia per l'ingegneria moderna e l'ottimizzazione industriale. Esperienza in consulenza e integrazione di sistemi.",
      nav_title: "Navigazione",
      contact_title: "Contatti",
      rights: "Tutti i diritti riservati.",
      legal: "Note Legali",
      privacy: "Privacy"
    },
    home_expertise: {
      title: "La Nostra Competenza",
      desc: "SISC offre una gamma completa di servizi per modernizzare la vostra infrastruttura industriale.",
      link: "Vedi tutti i nostri servizi"
    }
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('fr');

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t: translations[language] }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};