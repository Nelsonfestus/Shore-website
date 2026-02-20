import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { ChevronRight, Check, Mail, Phone } from 'lucide-react';
import { useLanguage } from '../components/LanguageContext';

function FaqItem({ question, answer }) {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <div className="border border-slate-200 rounded-2xl bg-white overflow-hidden shadow-sm hover:shadow-md hover:border-blue-300 transition-all duration-300">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-6 text-left hover:bg-slate-50/50 transition-colors"
      >
        <span className="font-semibold text-slate-900 pr-4 text-lg">{question}</span>
        <ChevronRight className={`w-5 h-5 text-slate-500 flex-shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-90' : ''}`} />
      </button>
      <div className={`overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-48' : 'max-h-0'}`}>
        <p className="px-6 pb-6 text-slate-600 leading-relaxed text-base">{answer}</p>
      </div>
    </div>
  );
}

export default function AssessmentCustomTalent() {
  const { language } = useLanguage();
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    company: '',
    phone: '',
    message: ''
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const content = {
    en: {
      breadcrumb: ['Home', 'Solutions', 'Talent Assessment', 'Custom Talent Assessments'],
      heroTitle: 'Custom Talent Assessments',
      heroSubtitle: 'Personalized design for precise results',
      heroDescription: 'Tailored assessment solutions designed specifically for your organizational needs, ensuring accurate and relevant talent insights.',
      
      overviewTitle: 'Overview & Benefits',
      overviewText: 'Our custom talent assessments are designed from the ground up to align with your unique organizational culture, competencies, and strategic objectives. Unlike off-the-shelf solutions, we work closely with you to develop assessment frameworks that capture what truly matters for success in your organization.',
      benefits: [
        'Fully customized to your organizational needs',
        'Aligned with your competency models and values',
        'Higher predictive validity for your specific context',
        'Flexible delivery formats and integration options',
        'Ongoing refinement based on performance data'
      ],

      processTitle: 'Our Process & Methodology',
      processSteps: [
        { title: 'Discovery & Analysis', desc: 'Deep dive into your organizational culture, key roles, and success criteria.' },
        { title: 'Design & Development', desc: 'Create custom assessment framework aligned with your competencies and values.' },
        { title: 'Validation & Testing', desc: 'Pilot and refine assessments to ensure reliability and validity.' },
        { title: 'Implementation & Support', desc: 'Deploy assessments and provide ongoing optimization support.' }
      ],

      impactTitle: 'Impact & Results',
      impactText: 'Organizations using custom assessments see significant improvements in hiring accuracy, cultural fit, and long-term retention.',
      impactStats: [
        { label: 'Increase in Hiring Accuracy', value: '45%' },
        { label: 'Improvement in Cultural Fit', value: '60%' },
        { label: 'Reduction in Turnover', value: '35%' }
      ],

      journeyTitle: 'The Candidate Journey',
      journeyText: 'Candidates experience a professional, branded assessment process that reflects your organizational values and provides meaningful feedback on their strengths and development areas.',

      faqTitle: 'Frequently Asked Questions',
      faqs: [
        { q: 'How long does it take to develop a custom assessment?', a: 'Typically 8-12 weeks from initial consultation to full deployment, depending on complexity and scope.' },
        { q: 'Can custom assessments be updated over time?', a: 'Yes, we recommend regular reviews and updates based on performance data and evolving organizational needs.' },
        { q: 'How do custom assessments differ from standard tools?', a: 'Custom assessments are designed specifically for your context, ensuring higher relevance and predictive accuracy for your unique roles and culture.' }
      ],

      relatedTitle: 'Explore Other Assessment Services',
      relatedServices: [
        { title: 'Behavioral Analysis', desc: 'Understand motivations and drivers', page: 'AssessmentBehavioral', color: 'green' },
        { title: 'Leadership Competency', desc: 'Develop current and future leaders', page: 'AssessmentLeadershipCompetency', color: 'purple' },
        { title: 'Assessment Centers', desc: 'Real simulations, multidimensional insights', page: 'AssessmentCenters', color: 'orange' }
      ],

      ctaTitle: 'Ready to Get Started?',
      ctaText: 'Contact us to discuss how custom talent assessments can transform your hiring and development processes.',
      formTitle: 'Request a Consultation',
      submitButton: 'Send Request'
    },
    es: {
      breadcrumb: ['Inicio', 'Soluciones', 'Evaluación de Talento', 'Evaluaciones de Talento a Medida'],
      heroTitle: 'Evaluaciones de Talento a Medida',
      heroSubtitle: 'Diseño personalizado para resultados precisos',
      heroDescription: 'Soluciones de evaluación personalizadas diseñadas específicamente para las necesidades de su organización, asegurando información precisa y relevante del talento.',
      
      overviewTitle: 'Descripción y Beneficios',
      overviewText: 'Nuestras evaluaciones de talento personalizadas están diseñadas desde cero para alinearse con su cultura organizacional única, competencias y objetivos estratégicos. A diferencia de las soluciones estándar, trabajamos estrechamente con usted para desarrollar marcos de evaluación que capturen lo que realmente importa para el éxito en su organización.',
      benefits: [
        'Totalmente personalizadas para sus necesidades organizacionales',
        'Alineadas con sus modelos de competencias y valores',
        'Mayor validez predictiva para su contexto específico',
        'Formatos de entrega flexibles y opciones de integración',
        'Refinamiento continuo basado en datos de desempeño'
      ],

      processTitle: 'Nuestro Proceso y Metodología',
      processSteps: [
        { title: 'Descubrimiento y Análisis', desc: 'Inmersión profunda en su cultura organizacional, roles clave y criterios de éxito.' },
        { title: 'Diseño y Desarrollo', desc: 'Crear marco de evaluación personalizado alineado con sus competencias y valores.' },
        { title: 'Validación y Pruebas', desc: 'Pilotear y refinar evaluaciones para asegurar confiabilidad y validez.' },
        { title: 'Implementación y Soporte', desc: 'Desplegar evaluaciones y proporcionar soporte de optimización continua.' }
      ],

      impactTitle: 'Impacto y Resultados',
      impactText: 'Las organizaciones que utilizan evaluaciones personalizadas ven mejoras significativas en la precisión de contratación, ajuste cultural y retención a largo plazo.',
      impactStats: [
        { label: 'Aumento en Precisión de Contratación', value: '45%' },
        { label: 'Mejora en Ajuste Cultural', value: '60%' },
        { label: 'Reducción en Rotación', value: '35%' }
      ],

      journeyTitle: 'El Recorrido del Candidato',
      journeyText: 'Los candidatos experimentan un proceso de evaluación profesional y de marca que refleja los valores de su organización y proporciona retroalimentación significativa sobre sus fortalezas y áreas de desarrollo.',

      faqTitle: 'Preguntas Frecuentes',
      faqs: [
        { q: '¿Cuánto tiempo toma desarrollar una evaluación personalizada?', a: 'Típicamente 8-12 semanas desde la consulta inicial hasta el despliegue completo, dependiendo de la complejidad y alcance.' },
        { q: '¿Se pueden actualizar las evaluaciones personalizadas con el tiempo?', a: 'Sí, recomendamos revisiones y actualizaciones regulares basadas en datos de desempeño y necesidades organizacionales en evolución.' },
        { q: '¿En qué se diferencian las evaluaciones personalizadas de las herramientas estándar?', a: 'Las evaluaciones personalizadas están diseñadas específicamente para su contexto, asegurando mayor relevancia y precisión predictiva para sus roles y cultura únicos.' }
      ],

      relatedTitle: 'Explorar Otros Servicios de Evaluación',
      relatedServices: [
        { title: 'Análisis de Comportamiento', desc: 'Comprende las motivaciones e impulsores', page: 'AssessmentBehavioral', color: 'green' },
        { title: 'Competencias de Liderazgo', desc: 'Desarrolla líderes actuales y futuros', page: 'AssessmentLeadershipCompetency', color: 'purple' },
        { title: 'Centros de Evaluación', desc: 'Simulaciones reales, insights multidimensionales', page: 'AssessmentCenters', color: 'orange' }
      ],

      ctaTitle: '¿Listo para Comenzar?',
      ctaText: 'Contáctenos para discutir cómo las evaluaciones de talento personalizadas pueden transformar sus procesos de contratación y desarrollo.',
      formTitle: 'Solicitar una Consulta',
      submitButton: 'Enviar Solicitud'
    }
  };

  const t = content[language];

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(language === 'en' ? 'Thank you! We will contact you within 24 hours.' : '¡Gracias! Te contactaremos en 24 horas.');
    setFormData({ fullName: '', email: '', company: '', phone: '', message: '' });
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Breadcrumbs */}
      <div className="bg-gradient-to-r from-slate-50 via-white to-slate-50 border-b border-slate-200/60 pt-20 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center gap-2 text-sm text-slate-600 font-medium">
            {t.breadcrumb.map((crumb, index) => (
              <React.Fragment key={index}>
                {index > 0 && <ChevronRight className="w-4 h-4" />}
                {index < t.breadcrumb.length - 1 ? (
                  <Link 
                    to={createPageUrl(crumb === 'Home' || crumb === 'Inicio' ? 'Home' : crumb === 'Solutions' || crumb === 'Soluciones' ? 'Home' : 'Assessment')} 
                    className="hover:text-blue-600 transition-all duration-200 hover:underline underline-offset-4"
                  >
                    {crumb}
                  </Link>
                ) : (
                  <span className="text-slate-900 font-semibold">{crumb}</span>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>

      {/* Hero Section - Background Image */}
      <section className="relative py-20 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69249e7c766a5a9229773399/66d68bc07_image.png')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/85 via-blue-800/80 to-indigo-900/85"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
        <div className="relative max-w-4xl mx-auto px-6 text-center">

          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight leading-tight drop-shadow-2xl">
            {t.heroTitle}
          </h1>
          <p className="text-2xl text-white/95 mb-3 font-light tracking-wide drop-shadow-lg">
            {t.heroSubtitle}
          </p>
          <p className="text-lg text-white/90 max-w-2xl mx-auto leading-relaxed drop-shadow-lg">
            {t.heroDescription}
          </p>
        </div>
      </section>

      {/* Overview & Benefits */}
      <section className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-slate-900 mb-8 tracking-tight text-center">{t.overviewTitle}</h2>
          <p className="text-xl text-slate-700 mb-12 leading-relaxed font-light text-center">{t.overviewText}</p>
          
          <div className="grid md:grid-cols-2 gap-6">
            {t.benefits.map((benefit, index) => (
              <div key={index} className="flex items-start gap-4 p-4 rounded-xl bg-white border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-blue-500/10 hover:border-blue-300 hover:scale-[1.02] hover:-translate-y-1 transition-all duration-300">
                <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center flex-shrink-0 shadow-lg shadow-blue-500/25">
                  <Check className="w-5 h-5 text-white" />
                </div>
                <span className="text-slate-700 leading-relaxed pt-1">{benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process & Methodology */}
      <section className="py-24 bg-gradient-to-br from-slate-50 via-blue-50/30 to-slate-50 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxIDAgNiAyLjY5IDYgNnMtMi42OSA2LTYgNi02LTIuNjktNi02IDIuNjktNiA2LTZ6TTI0IDZjMy4zMSAwIDYgMi42OSA2IDZzLTIuNjkgNi02IDYtNi0yLjY5LTYtNiAyLjY5LTYgNi02eiIgZmlsbD0iIzAwMCIgZmlsbC1vcGFjaXR5PSIuMDIiLz48L2c+PC9zdmc+')] opacity-50"></div>
        <div className="relative max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-slate-900 mb-16 text-center tracking-tight">{t.processTitle}</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {t.processSteps.map((step, index) => (
              <div key={index} className="text-center group">
                <div className="relative w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-600 text-white text-3xl font-bold flex items-center justify-center mx-auto mb-6 shadow-xl shadow-blue-500/30 group-hover:scale-110 group-hover:shadow-2xl group-hover:shadow-blue-500/40 transition-all duration-300">
                  {index + 1}
                  <div className="absolute inset-0 rounded-2xl bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-3 group-hover:text-blue-600 transition-colors duration-300">{step.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact & Results */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-slate-900 mb-8 text-center tracking-tight">{t.impactTitle}</h2>
          <p className="text-xl text-slate-700 mb-16 text-center max-w-3xl mx-auto leading-relaxed font-light">{t.impactText}</p>
          
          <div className="grid md:grid-cols-3 gap-8">
            {t.impactStats.map((stat, index) => (
              <div key={index} className="text-center p-8 rounded-2xl bg-white border border-slate-200 shadow-lg hover:shadow-2xl hover:shadow-blue-500/10 hover:border-blue-300 hover:scale-[1.05] hover:-translate-y-2 transition-all duration-300 group">
                <div className="text-6xl font-bold bg-gradient-to-br from-blue-600 to-indigo-600 bg-clip-text text-transparent mb-4 group-hover:scale-110 transition-transform duration-300">{stat.value}</div>
                <div className="text-slate-700 font-semibold text-lg">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Candidate Journey */}
      <section className="py-24 bg-gradient-to-br from-blue-50/30 to-slate-50">
        <div className="max-w-5xl mx-auto px-6">
          <div className="bg-white rounded-3xl shadow-xl border border-slate-200 p-12 hover:shadow-2xl transition-shadow duration-500">
            <h2 className="text-4xl font-bold text-slate-900 mb-6 tracking-tight">{t.journeyTitle}</h2>
            <p className="text-xl text-slate-700 leading-relaxed font-light">{t.journeyText}</p>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-24 bg-white">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-slate-900 mb-12 text-center tracking-tight">{t.faqTitle}</h2>
          <div className="space-y-4">
            {t.faqs.map((faq, index) => (
              <FaqItem key={index} question={faq.q} answer={faq.a} />
            ))}
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section className="py-24 bg-gradient-to-br from-slate-50 to-white">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-slate-900 mb-12 text-center tracking-tight">{t.relatedTitle}</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {t.relatedServices.map((service, index) => (
              <Link
                key={index}
                to={createPageUrl(service.page)}
                className="group bg-white rounded-2xl p-8 border border-slate-200 hover:border-blue-300 hover:shadow-xl transition-all duration-300"
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br from-${service.color}-500 to-${service.color}-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <ChevronRight className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">
                  {service.title}
                </h3>
                <p className="text-slate-600 text-sm">{service.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA & Contact Form */}
      <section className="py-24 bg-gradient-to-br from-slate-50 via-blue-50/20 to-slate-50 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxIDAgNiAyLjY5IDYgNnMtMi42OSA2LTYgNi02LTIuNjktNi02IDIuNjktNiA2LTZ6TTI0IDZjMy4zMSAwIDYgMi42OSA2IDZzLTIuNjkgNi02IDYtNi0yLjY5LTYtNiAyLjY5LTYgNi02eiIgZmlsbD0iIzAwMCIgZmlsbC1vcGFjaXR5PSIuMDIiLz48L2c+PC9zdmc+')] opacity-50"></div>
        <div className="relative max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight">{t.ctaTitle}</h2>
            <p className="text-xl text-slate-700 font-light">{t.ctaText}</p>
          </div>

          <div className="bg-white rounded-3xl shadow-2xl border border-slate-200 p-10 backdrop-blur-sm">
            <h3 className="text-3xl font-bold text-slate-900 mb-8 tracking-tight">{t.formTitle}</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <Input 
                  placeholder={language === 'en' ? 'Full Name' : 'Nombre Completo'}
                  value={formData.fullName}
                  onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                  required
                  className="h-12 px-4 border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 rounded-xl"
                />
                <Input 
                  type="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  required
                  className="h-12 px-4 border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 rounded-xl"
                />
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <Input 
                  placeholder={language === 'en' ? 'Company' : 'Empresa'}
                  value={formData.company}
                  onChange={(e) => setFormData({...formData, company: e.target.value})}
                  className="h-12 px-4 border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 rounded-xl"
                />
                <Input 
                  type="tel"
                  placeholder={language === 'en' ? 'Phone' : 'Teléfono'}
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  className="h-12 px-4 border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 rounded-xl"
                />
              </div>
              <Textarea 
                placeholder={language === 'en' ? 'Tell us about your needs...' : 'Cuéntanos sobre tus necesidades...'}
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
                className="min-h-[140px] px-4 py-3 border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 rounded-xl resize-none"
              />
              <Button type="submit" size="lg" className="w-full h-14 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white font-semibold text-lg shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/40 transition-all duration-300 rounded-xl">
                <Mail className="w-5 h-5 mr-2" />
                {t.submitButton}
              </Button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}