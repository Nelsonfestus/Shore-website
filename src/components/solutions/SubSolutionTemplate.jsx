import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, ArrowRight, TrendingUp } from 'lucide-react';
import { useLanguage } from '../LanguageContext';
import { useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/utils';

export default function SubSolutionTemplate({
  hero,
  proofStats,
  whenToUse,
  products,
  processSteps,
  evidence,
  relatedLinks,
  ctas
}) {
  const { language } = useLanguage();
  const navigate = useNavigate();

  return (
    <div className="bg-gradient-to-b from-[#0A1628] to-[#0F1B2E]">
      {/* Hero Section */}
      <section 
        className="relative py-32 overflow-hidden"
        aria-label={language === 'en' ? 'Hero section' : 'Sección principal'}
      >
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 right-20 w-96 h-96 bg-amber-500 rounded-full blur-3xl animate-pulse"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <div className="max-w-4xl">
            <Badge className="mb-4 bg-amber-500/10 text-amber-400 border-amber-500/20">
              {hero.badge?.[language]}
            </Badge>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
              {hero.title[language]}
            </h1>
            <p className="text-2xl text-amber-400 mb-6 font-semibold">
              {hero.subtitle[language]}
            </p>
            <p className="text-xl text-gray-300 leading-relaxed mb-8">
              {hero.description[language]}
            </p>
            <div className="flex flex-wrap gap-4">
              <Button 
                size="lg"
                onClick={() => navigate(createPageUrl('Home') + '#contact')}
                className="bg-amber-500 hover:bg-amber-600 text-gray-900 font-semibold px-8"
              >
                {language === 'en' ? 'Start a Conversation' : 'Iniciar una Conversación'}
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button 
                size="lg"
                variant="outline"
                className="border-2 border-white/20 text-white hover:bg-white/10"
              >
                {language === 'en' ? 'View Case Studies' : 'Ver Casos de Estudio'}
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Proof Stats Section */}
      {proofStats && (
        <section 
          className="py-16 bg-[#0F1B2E] border-y border-white/5"
          aria-label={language === 'en' ? 'Statistics' : 'Estadísticas'}
        >
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {proofStats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-4xl md:text-5xl font-bold text-amber-400 mb-2">
                    {stat.value[language]}
                  </div>
                  <div className="text-sm text-gray-400">
                    {stat.label[language]}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* When to Use Section */}
      {whenToUse && (
        <section 
          className="py-20 bg-[#0A1628]"
          aria-label={language === 'en' ? 'When to use this solution' : 'Cuándo usar esta solución'}
        >
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 text-center">
              {language === 'en' ? 'When to Use This Solution' : 'Cuándo Usar Esta Solución'}
            </h2>
            <p className="text-gray-400 text-center mb-12 max-w-3xl mx-auto">
              {language === 'en' 
                ? 'This solution is ideal for organizations facing these challenges:' 
                : 'Esta solución es ideal para organizaciones que enfrentan estos desafíos:'}
            </p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {whenToUse.map((scenario, index) => (
                <Card 
                  key={index}
                  className="bg-gradient-to-br from-[#1A2F4A]/80 to-[#0F1B2E]/80 border-2 border-white/10 hover:border-amber-500/40 transition-all"
                >
                  <CardContent className="p-6">
                    <div className="flex items-start gap-3">
                      <CheckCircle className="w-6 h-6 text-amber-400 flex-shrink-0 mt-1" />
                      <p className="text-white leading-relaxed">
                        {scenario[language]}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Products Section */}
      {products && (
        <section 
          className="py-20 bg-[#0F1B2E]"
          aria-label={language === 'en' ? 'Service offerings' : 'Ofertas de servicio'}
        >
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-12 text-center">
              {language === 'en' ? 'Our Approach' : 'Nuestro Enfoque'}
            </h2>
            <div className="space-y-8">
              {products.map((product, index) => (
                <Card 
                  key={index}
                  className="bg-gradient-to-br from-[#1A2F4A]/50 to-[#0F1B2E]/50 border-2 border-white/10"
                >
                  <CardHeader>
                    <CardTitle className="text-2xl text-white flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-amber-500/20 flex items-center justify-center text-amber-400 font-bold">
                        {index + 1}
                      </div>
                      {product.name[language]}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-300 mb-6 leading-relaxed">
                      {product.description[language]}
                    </p>
                    {product.keyFeatures && (
                      <div>
                        <h4 className="text-white font-semibold mb-3">
                          {language === 'en' ? 'Key Features:' : 'Características Clave:'}
                        </h4>
                        <ul className="space-y-2">
                          {product.keyFeatures.map((feature, idx) => (
                            <li key={idx} className="flex items-start gap-2 text-gray-300">
                              <CheckCircle className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
                              <span>{feature[language]}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Process Steps Section */}
      {processSteps && (
        <section 
          className="py-20 bg-[#0A1628]"
          aria-label={language === 'en' ? 'Process steps' : 'Pasos del proceso'}
        >
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 text-center">
              {language === 'en' ? 'How It Works' : 'Cómo Funciona'}
            </h2>
            <p className="text-gray-400 text-center mb-12">
              {language === 'en' 
                ? 'Our proven process for delivering results' 
                : 'Nuestro proceso comprobado para entregar resultados'}
            </p>
            <div className="relative">
              {/* Timeline line */}
              <div className="hidden md:block absolute top-12 left-0 right-0 h-1 bg-gradient-to-r from-amber-500/20 via-amber-500 to-amber-500/20"></div>
              
              <div className="grid md:grid-cols-4 gap-8">
                {processSteps.map((step, index) => (
                  <div key={index} className="relative">
                    <div className="bg-gradient-to-br from-[#1A2F4A] to-[#0F1B2E] rounded-2xl p-6 border border-amber-500/20 hover:border-amber-500/40 transition-all">
                      {/* Step number */}
                      <div className="absolute -top-4 -left-4 w-12 h-12 rounded-full bg-gradient-to-br from-amber-500 to-amber-600 flex items-center justify-center text-gray-900 font-bold text-lg shadow-lg z-10">
                        {step.step}
                      </div>
                      <h3 className="text-lg font-bold text-white mb-2 mt-2">
                        {step.title[language]}
                      </h3>
                      <p className="text-gray-400 text-sm leading-relaxed">
                        {step.description[language]}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Evidence Section */}
      {evidence && (
        <section 
          className="py-20 bg-[#0F1B2E]"
          aria-label={language === 'en' ? 'Evidence and results' : 'Evidencia y resultados'}
        >
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-12 text-center">
              {language === 'en' ? 'Proven Results' : 'Resultados Comprobados'}
            </h2>
            
            {/* Case Study Tiles */}
            {evidence.caseTiles && (
              <div className="grid md:grid-cols-3 gap-6 mb-16">
                {evidence.caseTiles.map((caseStudy, index) => (
                  <Card 
                    key={index}
                    className="bg-gradient-to-br from-[#1A2F4A]/80 to-[#0F1B2E]/80 border-2 border-white/10 hover:border-amber-500/40 transition-all group cursor-pointer"
                  >
                    <CardContent className="p-6">
                      <TrendingUp className="w-8 h-8 text-amber-400 mb-4" />
                      <h3 className="text-xl font-bold text-white mb-2 group-hover:text-amber-400 transition-colors">
                        {caseStudy.title[language]}
                      </h3>
                      <p className="text-gray-400 text-sm mb-4">
                        {caseStudy.industry[language]}
                      </p>
                      <p className="text-amber-400 font-semibold">
                        {caseStudy.result[language]}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}

            {/* Testimonials */}
            {evidence.testimonials && (
              <div className="grid md:grid-cols-2 gap-6">
                {evidence.testimonials.map((testimonial, index) => (
                  <Card 
                    key={index}
                    className="bg-gradient-to-br from-[#1A2F4A]/50 to-[#0F1B2E]/50 border-2 border-white/10"
                  >
                    <CardContent className="p-8">
                      <p className="text-lg text-white mb-6 italic leading-relaxed">
                        "{testimonial.quote[language]}"
                      </p>
                      <div className="flex items-center gap-4">
                        <div 
                          className="w-12 h-12 rounded-full"
                          style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}
                        />
                        <div>
                          <div className="text-white font-semibold">
                            {testimonial.author[language]}
                          </div>
                          <div className="text-gray-400 text-sm">
                            {testimonial.role[language]}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* Related Links Section */}
      {relatedLinks && (
        <section 
          className="py-16 bg-[#0A1628] border-y border-white/5"
          aria-label={language === 'en' ? 'Related solutions' : 'Soluciones relacionadas'}
        >
          <div className="max-w-7xl mx-auto px-6">
            <h3 className="text-2xl font-bold text-white mb-6 text-center">
              {language === 'en' ? 'Related Solutions' : 'Soluciones Relacionadas'}
            </h3>
            <div className="flex flex-wrap justify-center gap-4">
              {relatedLinks.map((link, index) => (
                <Button
                  key={index}
                  variant="outline"
                  onClick={() => navigate(createPageUrl(link.page))}
                  className="border-2 border-white/20 text-white hover:bg-amber-500/20 hover:border-amber-500/40"
                >
                  {link.label[language]}
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      {ctas && (
        <section 
          className="py-20 bg-gradient-to-b from-[#0F1B2E] to-[#0A1628]"
          aria-label={language === 'en' ? 'Call to action' : 'Llamado a la acción'}
        >
          <div className="max-w-4xl mx-auto px-6 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              {ctas.title[language]}
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              {ctas.subtitle[language]}
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button 
                size="lg"
                onClick={() => navigate(createPageUrl('Home') + '#contact')}
                className="bg-amber-500 hover:bg-amber-600 text-gray-900 font-semibold px-8"
              >
                {language === 'en' ? 'Contact Us' : 'Contáctanos'}
              </Button>
              <Button 
                size="lg"
                variant="outline"
                className="border-2 border-white/20 text-white hover:bg-white/10"
              >
                {language === 'en' ? 'Schedule a Call' : 'Agendar una Llamada'}
              </Button>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}