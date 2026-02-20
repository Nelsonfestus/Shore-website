import React, { createContext, useContext, useState, useEffect } from 'react';

const LanguageContext = createContext();

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

export const translations = {
  en: {
    // Navigation
    forCompanies: "For Companies",
    forExecutives: "For Executives",
    solutions: "Solutions",
    industries: "Expertise",
    insights: "Insights",
    caseStudies: "Case Studies",
    about: "About",
    globalPresence: "Global Presence",
    contact: "Contact",
    
    // Hero
    heroTitle: "Transform Your Organization",
    heroSubtitle: "Through Exceptional Talent",
    heroDescription: "End-to-end talent solutions for every stage of your organization—from finding exceptional leaders to developing teams and navigating transitions.",
    getStarted: "Get Started",
    scheduleCall: "Schedule a Call",
    
    // Metrics
    executivesPlaced: "Executives Placed",
    clientSatisfaction: "Client Satisfaction",
    globalMarkets: "Global Markets",
    yearsExperience: "Years Experience",
    
    // Solutions
    solutionsTitle: "Our Solutions",
    solutionsSubtitle: "Comprehensive Talent Solutions",
    executiveSearch: "Executive Search",
    executiveSearchDesc: "Find transformational leaders who drive growth and innovation in your organization.",
    outplacement: "Outplacement",
    outplacementDesc: "Dignified career transition support that protects your employer brand and supports your people.",
    assessments: "Leadership Assessments",
    assessmentsDesc: "Data-driven insights to identify, develop, and deploy your leadership talent effectively.",
    talentDev: "Talent Development",
    talentDevDesc: "Custom leadership development programs that accelerate performance and retention.",
    talentAcquisition: "Talent Acquisition",
    talentAcquisitionDesc: "Strategic hiring solutions for professional and technical roles.",
    nearshoring: "Nearshoring & RPO",
    nearshoringDesc: "Strategic workforce solutions that optimize costs while maintaining quality and cultural fit.",
    orgTransformation: "Organizational Transformation",
    orgTransformationDesc: "Change management and transformation services.",
    learnMore: "Learn More",
    
    // Process
    ourProcess: "Our Process",
    processStep1: "Discovery",
    processStep1Desc: "Deep dive into your culture, challenges, and strategic objectives",
    processStep2: "Strategy",
    processStep2Desc: "Develop tailored approach with clear timelines and success metrics",
    processStep3: "Execution",
    processStep3Desc: "Leverage our global network and proprietary assessment tools",
    processStep4: "Integration",
    processStep4Desc: "Ensure successful onboarding and long-term fit",
    
    // Case Studies
    caseStudiesTitle: "Success Stories",
    caseStudiesSubtitle: "Real Results for Real Businesses",
    viewCase: "View Case Study",
    
    // Testimonials
    testimonialsTitle: "What Our Clients Say",
    
    // Global Presence
    globalTitle: "Global Reach, Local Expertise",
    globalSubtitle: "Operating across 6 continents with deep market knowledge",
    
    // Partners
    partnersTitle: "Strategic Partners",
    partnersSubtitle: "Working with the world's leading talent organizations",
    
    // Contact
    contactTitle: "Let's Start a Conversation",
    contactSubtitle: "Whether you're seeking talent or exploring opportunities, we're here to help",
    fullName: "Full Name",
    email: "Email",
    company: "Company",
    message: "How can we help?",
    send: "Send Message",
    orSchedule: "Or schedule a call directly",
    bookConsultation: "Book a Consultation",
    
    // Footer
    footerTagline: "SHORE | Executive Search and Outplacement (Career Transition) in Mexico and LATAM. Coaching, assessment, and change management. Since 1960.",
    followUs: "Follow Us",
  },
  es: {
    // Navigation
    forCompanies: "Para Empresas",
    forExecutives: "Para Ejecutivos",
    solutions: "Soluciones",
    industries: "Experiencia",
    insights: "Perspectivas",
    caseStudies: "Casos de Éxito",
    about: "Quiénes Somos",
    globalPresence: "Presencia Global",
    contact: "Contacto",
    
    // Hero
    heroTitle: "Transforma Tu Organización",
    heroSubtitle: "CON Talento Excepcional",
    heroDescription: "Soluciones integrales de talento para cada etapa de tu organización—desde encontrar líderes excepcionales hasta desarrollar equipos y gestionar transiciones.",
    getStarted: "Comenzar",
    scheduleCall: "Agendar Llamada",
    
    // Metrics
    executivesPlaced: "Ejecutivos Colocados",
    clientSatisfaction: "Satisfacción del Cliente",
    globalMarkets: "Mercados Globales",
    yearsExperience: "Años de Experiencia",
    
    // Solutions
    solutionsTitle: "Nuestras Soluciones",
    solutionsSubtitle: "Soluciones Integrales de Talento",
    executiveSearch: "Búsqueda Ejecutiva",
    executiveSearchDesc: "Encuentre líderes transformacionales que impulsen el crecimiento e innovación en su organización.",
    outplacement: "Outplacement",
    outplacementDesc: "Apoyo digno en transición de carrera que protege su marca empleadora y respalda a su gente.",
    assessments: "Evaluaciones de Liderazgo",
    assessmentsDesc: "Insights basados en datos para identificar, desarrollar y desplegar su talento de liderazgo efectivamente.",
    talentDev: "Desarrollo de Talento",
    talentDevDesc: "Programas personalizados de desarrollo de liderazgo que aceleran el desempeño y retención.",
    talentAcquisition: "Adquisición de Talento",
    talentAcquisitionDesc: "Soluciones estratégicas de contratación para roles profesionales y técnicos.",
    nearshoring: "Nearshoring y RPO",
    nearshoringDesc: "Soluciones estratégicas de fuerza laboral que optimizan costos manteniendo calidad y ajuste cultural.",
    orgTransformation: "Transformación Organizacional",
    orgTransformationDesc: "Servicios de gestión del cambio y transformación.",
    learnMore: "Conocer Más",
    
    // Process
    ourProcess: "Nuestro Proceso",
    processStep1: "Descubrimiento",
    processStep1Desc: "Análisis profundo de su cultura, desafíos y objetivos estratégicos",
    processStep2: "Estrategia",
    processStep2Desc: "Desarrollo de enfoque personalizado con cronogramas claros y métricas de éxito",
    processStep3: "Ejecución",
    processStep3Desc: "Aprovechamos nuestra red global y herramientas de evaluación propietarias",
    processStep4: "Integración",
    processStep4Desc: "Aseguramos onboarding exitoso y ajuste a largo plazo",
    
    // Case Studies
    caseStudiesTitle: "Historias de Éxito",
    caseStudiesSubtitle: "Resultados Reales para Negocios Reales",
    viewCase: "Ver Caso de Estudio",
    
    // Testimonials
    testimonialsTitle: "Lo Que Dicen Nuestros Clientes",
    
    // Global Presence
    globalTitle: "Alcance Global, Expertise Local",
    globalSubtitle: "Operando en 6 continentes con profundo conocimiento del mercado",
    
    // Partners
    partnersTitle: "Socios Estratégicos",
    partnersSubtitle: "Trabajando con las principales organizaciones de talento del mundo",
    
    // Contact
    contactTitle: "Iniciemos una Conversación",
    contactSubtitle: "Ya sea que busque talento o explore oportunidades, estamos aquí para ayudar",
    fullName: "Nombre Completo",
    email: "Correo Electrónico",
    company: "Empresa",
    message: "¿Cómo podemos ayudar?",
    send: "Enviar Mensaje",
    orSchedule: "O agende una llamada directamente",
    bookConsultation: "Agendar Consultoría",
    
    // Footer
    footerTagline: "SHORE | Executive Search y Outplacement (Career Transition) en México y LATAM. Coaching, assessment y gestión del cambio. Desde 1960.",
    followUs: "Síguenos",
  }
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState('es');

  useEffect(() => {
    const savedLang = localStorage.getItem('shoregroup-lang');
    if (savedLang && (savedLang === 'en' || savedLang === 'es')) {
      setLanguage(savedLang);
    }
  }, []);

  const toggleLanguage = () => {
    const newLang = language === 'en' ? 'es' : 'en';
    setLanguage(newLang);
    localStorage.setItem('shoregroup-lang', newLang);
  };

  const t = translations[language];

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};