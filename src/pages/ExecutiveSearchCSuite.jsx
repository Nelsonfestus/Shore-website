import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';
import { CheckCircle, Calendar, Download, ArrowRight } from 'lucide-react';
import { useLanguage } from '../components/LanguageContext';
import { Link, useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { Helmet } from 'react-helmet-async';

export default function ExecutiveSearchCSuite() {
  const { language, toggleLanguage } = useLanguage();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const metaDescription = language === 'es'
    ? 'Shore: Búsqueda ejecutiva C-suite. Líderes transformacionales: CEOs, CFOs, COOs. Proceso confidencial y discreto. Red global de ejecutivos. 65+ años.'
    : 'Shore: C-suite executive search. Transformational leaders: CEOs, CFOs, COOs. Confidential, discreet process. Global executive network. 65+ years.';

  const content = {
    en: {
      heroTitle: 'C-Suite Executive Search',
      heroSubhead: 'Transformational leaders, delivered with speed and certainty',
      ctaPrimary: 'Book Consultation',
      ctaSecondary: 'View Case Studies',
      ctaDownload: 'Download Brief',
      backButton: 'Back to Home',
      contactButton: 'Contact',
      proof: [
        '100+ C-Suite placements annually',
        '95% first-year retention',
        'Global network of 50,000+ executives'
      ],
      whoForTitle: "Who It's For",
      whoForItems: [
        'PE-backed firms needing transformational CEOs',
        'Public companies seeking board-ready CFOs',
        'Organizations requiring confidential succession planning'
      ],
      benefitsTitle: 'Key Benefits',
      benefitsItems: [
        'Confidential, discreet process',
        'Board-level liaison and support',
        'Comprehensive assessment suite',
        '90-day replacement guarantee',
        'Average 4-6 weeks to finalist slate'
      ],
      processTitle: 'Our Process',
      processSteps: [
        'Discovery & role design',
        'Targeted market research',
        'Assessment & finalist presentation',
        'Offer negotiation & onboarding'
      ],
      caseStudyTitle: 'Success Story',
      caseStudyText: 'Placed Fortune 500 CFO in 42 days with 100% board approval and 3-year retention.',
      formTitle: 'Start Your Search',
      formName: 'Full Name',
      formEmail: 'Email',
      formPhone: 'Phone',
      formMessage: 'Tell us about your needs',
      formSubmit: 'Submit',
      formOr: 'Or',
      formCalendar: 'Book a Call Now',
      copyright: 'All rights reserved.'
    },
    es: {
      heroTitle: 'Búsqueda C-Suite',
      heroSubhead: 'Líderes transformacionales, con rapidez y certeza',
      ctaPrimary: 'Agendar Consulta',
      ctaSecondary: 'Ver Casos',
      ctaDownload: 'Descargar Brief',
      backButton: 'Volver al Inicio',
      contactButton: 'Contacto',
      proof: [
        '100+ colocaciones C-Suite anualmente',
        '95% retención primer año',
        'Red global de 50,000+ ejecutivos'
      ],
      whoForTitle: 'Para Quién Es',
      whoForItems: [
        'Empresas respaldadas por PE que necesitan CEOs transformacionales',
        'Empresas públicas buscando CFOs listos para Junta',
        'Organizaciones que requieren planificación de sucesión confidencial'
      ],
      benefitsTitle: 'Beneficios Clave',
      benefitsItems: [
        'Proceso confidencial y discreto',
        'Enlace y apoyo a nivel de Junta',
        'Suite integral de evaluación',
        'Garantía de reemplazo de 90 días',
        'Promedio de 4-6 semanas para lista final'
      ],
      processTitle: 'Nuestro Proceso',
      processSteps: [
        'Descubrimiento y diseño de rol',
        'Investigación de mercado dirigida',
        'Evaluación y presentación de finalistas',
        'Negociación de oferta e integración'
      ],
      caseStudyTitle: 'Historia de Éxito',
      caseStudyText: 'Colocamos CFO de Fortune 500 en 42 días con 100% aprobación de Junta y 3 años de retención.',
      formTitle: 'Inicie su Búsqueda',
      formName: 'Nombre Completo',
      formEmail: 'Correo Electrónico',
      formPhone: 'Teléfono',
      formMessage: 'Cuéntenos sobre sus necesidades',
      formSubmit: 'Enviar',
      formOr: 'O',
      formCalendar: 'Agendar Llamada Ahora',
      copyright: 'Todos los derechos reservados.'
    }
  };

  const t = content[language];

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(language === 'en' ? 'Thank you! We will contact you within 24 hours.' : '¡Gracias! Le contactaremos en 24 horas.');
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0A1628] to-[#0F1B2E]">
      <Helmet>
        <title>{language === 'es' ? 'Shore - Búsqueda C-Suite' : 'Shore - C-Suite Executive Search'}</title>
        <meta name="description" content={metaDescription} />
        <meta property="og:title" content={language === 'es' ? 'Shore - Búsqueda C-Suite' : 'Shore - C-Suite Executive Search'} />
        <meta property="og:description" content={metaDescription} />
        <meta property="og:site_name" content="Shore" />
        <meta name="twitter:title" content={language === 'es' ? 'Shore - Búsqueda C-Suite' : 'Shore - C-Suite Executive Search'} />
        <meta name="twitter:description" content={metaDescription} />
      </Helmet>

      {/* Minimal Header */}
      <header className="border-b border-white/10 bg-[#0e1726]">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link to={createPageUrl('Home')} className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-amber-500 to-amber-600 flex items-center justify-center">
              <span className="text-gray-900 font-bold text-xl">S</span>
            </div>
            <span className="text-white font-bold text-xl">The Shore Group</span>
          </Link>
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" onClick={toggleLanguage} className="text-gray-300">
              {language.toUpperCase()}
            </Button>
            <Button className="bg-amber-500 hover:bg-amber-600 text-gray-900 font-semibold">
              {t.contactButton}
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 right-20 w-96 h-96 bg-amber-500 rounded-full blur-3xl"></div>
        </div>
        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
            {t.heroTitle}
          </h1>
          <p className="text-2xl text-gray-300 mb-8 font-light">
            {t.heroSubhead}
          </p>
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <Button 
              size="lg" 
              className="bg-amber-500 hover:bg-amber-600 text-gray-900 font-semibold px-8"
              onClick={() => navigate(createPageUrl('Home') + '#contact')}
              data-cta="primary"
              data-intent="consultation"
            >
              <Calendar className="w-5 h-5 mr-2" />
              {t.ctaPrimary}
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-2 border-white/20 text-white hover:bg-white/10"
              onClick={() => navigate(createPageUrl('CaseStudies'))}
              data-cta="secondary"
              data-intent="case_studies"
            >
              <ArrowRight className="w-5 h-5 mr-2" />
              {t.ctaSecondary}
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-2 border-white/20 text-white hover:bg-white/10"
            >
              <Download className="w-5 h-5 mr-2" />
              {t.ctaDownload}
            </Button>
          </div>

          {/* Proof Points */}
          <div className="grid md:grid-cols-3 gap-6">
            {t.proof.map((point, idx) => (
              <div key={idx} className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
                <CheckCircle className="w-8 h-8 text-amber-400 mx-auto mb-3" />
                <p className="text-white font-semibold">{point}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who It's For */}
      <section className="py-16 bg-[#0F1B2E] border-y border-white/5">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-white text-center mb-8">
            {t.whoForTitle}
          </h2>
          <div className="space-y-4">
            {t.whoForItems.map((item, idx) => (
              <div key={idx} className="flex items-start gap-3">
                <ArrowRight className="w-6 h-6 text-amber-400 flex-shrink-0 mt-1" />
                <p className="text-lg text-gray-300">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-white text-center mb-12">
            {t.benefitsTitle}
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {t.benefitsItems.map((benefit, idx) => (
              <Card key={idx} className="bg-gradient-to-br from-[#1A2F4A]/80 to-[#0F1B2E]/80 border-2 border-white/10">
                <CardContent className="p-6 flex items-start gap-4">
                  <CheckCircle className="w-6 h-6 text-amber-400 flex-shrink-0 mt-1" />
                  <span className="text-gray-300">{benefit}</span>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-16 bg-[#0F1B2E] border-y border-white/5">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-white text-center mb-12">
            {t.processTitle}
          </h2>
          <div className="grid md:grid-cols-4 gap-6">
            {t.processSteps.map((step, idx) => (
              <div key={idx} className="text-center">
                <div className="w-12 h-12 rounded-full bg-amber-500 text-gray-900 font-bold text-xl flex items-center justify-center mx-auto mb-4">
                  {idx + 1}
                </div>
                <p className="text-white font-semibold">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Study */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-6">
          <Card className="bg-gradient-to-br from-[#1A2F4A]/80 to-[#0F1B2E]/80 border-2 border-amber-500/20">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold text-white mb-4">{t.caseStudyTitle}</h3>
              <p className="text-xl text-gray-300">{t.caseStudyText}</p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-20 bg-gradient-to-b from-[#0F1B2E] to-[#0A1628]">
        <div className="max-w-2xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-white text-center mb-12">
            {t.formTitle}
          </h2>
          <Card className="bg-gradient-to-br from-[#1A2F4A]/80 to-[#0F1B2E]/80 border-2 border-white/10">
            <CardContent className="p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                <Input
                  placeholder={t.formName}
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  className="bg-white/5 border-white/10 text-white h-12"
                />
                <Input
                  type="email"
                  placeholder={t.formEmail}
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                  className="bg-white/5 border-white/10 text-white h-12"
                />
                <Input
                  type="tel"
                  placeholder={t.formPhone}
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="bg-white/5 border-white/10 text-white h-12"
                />
                <Textarea
                  placeholder={t.formMessage}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  rows={4}
                  className="bg-white/5 border-white/10 text-white resize-none"
                />
                <Button type="submit" className="w-full bg-amber-500 hover:bg-amber-600 text-gray-900 font-semibold h-12">
                  {t.formSubmit}
                </Button>
              </form>
              <div className="text-center mt-6">
                <p className="text-gray-400 mb-4">{t.formOr}</p>
                <Button variant="outline" className="w-full border-2 border-white/20 text-white hover:bg-white/10">
                  <Calendar className="w-5 h-5 mr-2" />
                  {t.formCalendar}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Minimal Footer */}
      <footer className="border-t border-white/10 py-8">
        <div className="max-w-7xl mx-auto px-6 text-center text-gray-400 text-sm">
          <p>© 2024 The Shore Group. {t.copyright}</p>
        </div>
      </footer>
    </div>
  );
}