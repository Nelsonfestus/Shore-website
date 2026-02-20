import React, { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, Users, Layers, Briefcase, Rocket } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { useLanguage } from '../components/LanguageContext';
import { Helmet } from 'react-helmet-async';

export default function WorkforceSolutions() {
  const { language } = useLanguage();
  const navigate = useNavigate();

  const metaDescription = language === 'es'
    ? 'Shore: Soluciones de fuerza laboral escalables. RPO, MSP y nearshoring en México. Reduce costos de contratación 40-60%. Talento especializado bilingüe.'
    : 'Shore: Scalable workforce solutions. RPO, MSP and nearshoring in Mexico. Reduce hiring costs 40-60%. Specialized bilingual talent.';

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const content = {
    en: {
      title: 'Workforce Solutions',
      subtitle: 'Scalable hiring operations—on-demand, project, or fully managed.',
      backButton: 'Back to Home',
      servicesTitle: 'Workforce Services',
      contactCTA: 'Schedule a Consultation',
      bannerAlt: 'Workforce solutions and recruitment process outsourcing',
      services: [
        {
          icon: Users,
          title: 'RPO (Recruitment Process Outsourcing)',
          description: 'End-to-end recruitment operations managed by our expert team for scalability and efficiency.'
        },
        {
          icon: Layers,
          title: 'MSP (Managed Service Provider)',
          description: 'Strategic oversight of contingent workforce, vendor management, and compliance.'
        },
        {
          icon: Briefcase,
          title: 'Project-Based Hiring',
          description: 'Flexible talent acquisition for specific initiatives, expansions, or market entries.'
        },
        {
          icon: Rocket,
          title: 'Nearshoring Solutions',
          description: 'Build high-performing teams in Mexico with deep local market knowledge and support.'
        }
      ]
    },
    es: {
      title: 'Soluciones de Fuerza Laboral',
      subtitle: 'Operaciones de reclutamiento escalables: bajo demanda, por proyecto o completamente gestionadas.',
      backButton: 'Volver al Inicio',
      servicesTitle: 'Servicios de Fuerza Laboral',
      contactCTA: 'Agendar una Consultoría',
      bannerAlt: 'Soluciones de fuerza laboral y outsourcing de procesos de reclutamiento',
      services: [
        {
          icon: Users,
          title: 'RPO (Outsourcing de Procesos de Reclutamiento)',
          description: 'Operaciones de reclutamiento de extremo a extremo gestionadas por nuestro equipo experto para escalabilidad y eficiencia.'
        },
        {
          icon: Layers,
          title: 'MSP (Proveedor de Servicios Gestionados)',
          description: 'Supervisión estratégica de fuerza laboral contingente, gestión de proveedores y cumplimiento.'
        },
        {
          icon: Briefcase,
          title: 'Contratación por Proyecto',
          description: 'Adquisición de talento flexible para iniciativas específicas, expansiones o entradas al mercado.'
        },
        {
          icon: Rocket,
          title: 'Soluciones de Nearshoring',
          description: 'Construye equipos de alto rendimiento en México con profundo conocimiento del mercado local y soporte.'
        }
      ]
    }
  };

  const t = content[language];

  return (
    <div className="min-h-screen bg-[#0A1628]">
      <Helmet>
        <title>{language === 'es' ? 'Shore - Soluciones de Fuerza Laboral' : 'Shore - Workforce Solutions'}</title>
        <meta name="description" content={metaDescription} />
        <meta property="og:title" content={language === 'es' ? 'Shore - Soluciones de Fuerza Laboral' : 'Shore - Workforce Solutions'} />
        <meta property="og:description" content={metaDescription} />
        <meta property="og:site_name" content="Shore" />
        <meta name="twitter:title" content={language === 'es' ? 'Shore - Soluciones de Fuerza Laboral' : 'Shore - Workforce Solutions'} />
        <meta name="twitter:description" content={metaDescription} />
      </Helmet>

      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[500px] flex items-center justify-center overflow-hidden pt-20">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ 
            backgroundImage: `url('https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69249e7c766a5a9229773399/3a23d22c2_Workforce2.jpg')`
          }}
        />
        
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-[#0A1628]/70" />
        
        {/* Content */}
        <div className="relative z-10 text-center px-4 sm:px-6 max-w-4xl">
          <h1 
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 sm:mb-6 leading-tight px-2"
            style={{ 
              textShadow: '0 6px 80px rgba(0,0,0,0.9), 0 4px 40px rgba(0,0,0,0.7), 0 2px 15px rgba(0,0,0,0.5), 0 0 150px rgba(59,130,246,0.25)',
              fontFeatureSettings: '"kern" 1, "liga" 1'
            }}
          >
            {t.title}
          </h1>
          <p 
            className="text-base sm:text-lg md:text-xl text-white/90 mb-6 sm:mb-8 max-w-2xl mx-auto leading-relaxed px-2"
            style={{ 
              textShadow: '0 4px 50px rgba(0,0,0,0.9), 0 2px 20px rgba(0,0,0,0.7), 0 1px 8px rgba(0,0,0,0.5)',
              letterSpacing: '0.025em'
            }}
          >
            {t.subtitle}
          </p>
          <Button
            size="lg"
            className="bg-blue-500 hover:bg-blue-600 text-white font-semibold px-6 sm:px-8 py-5 sm:py-6 text-sm sm:text-base rounded-full min-h-[48px] w-full sm:w-auto max-w-xs"
            onClick={() => navigate(createPageUrl('Home') + '#contact')}
          >
            {t.contactCTA}
          </Button>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 relative border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-12 text-center">
            {t.servicesTitle}
          </h2>

          <div className="grid md:grid-cols-2 gap-6 mb-16">
            {t.services.map((service, index) => (
              <Card
                key={index}
                className="border-2 border-blue-500/20 bg-gradient-to-br from-[#1A2F4A]/80 to-[#0F1B2E]/80 backdrop-blur-md hover:border-blue-500/40 transition-all duration-300 hover:scale-105"
              >
                <CardHeader>
                  <div className="w-14 h-14 rounded-xl bg-blue-500/10 flex items-center justify-center mb-4">
                    <service.icon className="w-7 h-7 text-blue-400" />
                  </div>
                  <CardTitle className="text-2xl text-white">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-300 leading-relaxed">{service.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center">
            <Button
              size="lg"
              className="bg-amber-500 hover:bg-amber-600 text-gray-900 font-semibold px-8 py-6 text-lg shadow-xl shadow-amber-500/20"
              onClick={() => navigate(createPageUrl('Home') + '#contact')}
            >
              {t.contactCTA}
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}