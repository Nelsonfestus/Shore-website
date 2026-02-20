import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Search, Users, ClipboardCheck, TrendingUp, Globe2, Building2, ArrowRight } from 'lucide-react';
import { useLanguage } from '../LanguageContext';
import { useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/utils';

export default function ServicesSection() {
  const { language } = useLanguage();
  const navigate = useNavigate();
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const services = [
    {
      icon: Search,
      titleEN: 'Talent Acquisition & Search',
      titleES: 'Adquisición de Talento y Búsqueda',
      descriptionEN: 'Find, attract, and secure transformational leaders and high-impact specialists.',
      descriptionES: 'Identificamos y aseguramos líderes transformacionales y especialistas de alto impacto.',
      pageName: 'AcquisitionSearch'
    },
    {
      icon: ClipboardCheck,
      titleEN: 'Leadership & Talent Assessment',
      titleES: 'Evaluación de Liderazgo y Talento',
      descriptionEN: 'Evidence-based insights to select, develop, and plan succession with confidence.',
      descriptionES: 'Insights basados en evidencia para selección, desarrollo y sucesión con confianza.',
      pageName: 'Assessment'
    },
    {
      icon: TrendingUp,
      titleEN: 'Leadership Development',
      titleES: 'Desarrollo de Liderazgo',
      descriptionEN: 'Programs and coaching that elevate performance, engagement, and retention.',
      descriptionES: 'Programas y coaching que elevan desempeño, compromiso y retención.',
      pageName: 'LeadershipDevelopment'
    },
    {
      icon: Users,
      titleEN: 'Career Transition & Mobility',
      titleES: 'Transición y Movilidad de Carrera',
      descriptionEN: 'Dignified outplacement and internal mobility that protect brand and people.',
      descriptionES: 'Outplacement y movilidad interna con dignidad, protegiendo tu marca y a tu gente.',
      pageName: 'Outplacement'
    },
    {
      icon: Globe2,
      titleEN: 'Workforce Solutions (RPO, MSP, Projects)',
      titleES: 'Soluciones de Fuerza Laboral (RPO, MSP, Proyectos)',
      descriptionEN: 'Scalable hiring operations—on-demand, project, or fully managed.',
      descriptionES: 'Operaciones de reclutamiento escalables: bajo demanda, por proyecto o completamente gestionadas.',
      pageName: 'WorkforceSolutions'
    },
    {
      icon: Building2,
      titleEN: 'Business & Organizational Transformation',
      titleES: 'Transformación Organizacional y del Negocio',
      descriptionEN: 'Align org design, culture, and talent through change and M&A.',
      descriptionES: 'Alineamos diseño organizacional, cultura y talento durante el cambio y el M&A.',
      pageName: 'OrganizationalTransformation'
    }
  ];

  return (
    <section className="py-20 bg-slate-50" id="services">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">
            {language === 'en' ? 'Our Solutions' : 'Nuestras Soluciones'}
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            {language === 'en'
              ? 'Comprehensive talent solutions designed to drive organizational success'
              : 'Soluciones integrales de talento diseñadas para impulsar el éxito organizacional'}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card
                key={index}
                className={`relative overflow-hidden transition-all duration-300 hover:shadow-xl cursor-pointer ${
                  hoveredIndex === index ? 'scale-105' : ''
                }`}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                onClick={() => navigate(createPageUrl(service.pageName))}
              >
                <CardHeader>
                  <div className="mb-4">
                    <div className="inline-flex p-3 rounded-lg bg-blue-100">
                      <Icon className="w-6 h-6 text-blue-900" />
                    </div>
                  </div>
                  <CardTitle className="text-xl mb-2">
                    {language === 'en' ? service.titleEN : service.titleES}
                  </CardTitle>
                  <CardDescription className="text-base">
                    {language === 'en' ? service.descriptionEN : service.descriptionES}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button
                    variant="ghost"
                    className="group w-full justify-between text-blue-900 hover:text-blue-700 hover:bg-blue-50"
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate(createPageUrl(service.pageName));
                    }}
                  >
                    {language === 'en' ? 'View services' : 'Ver servicios'}
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}