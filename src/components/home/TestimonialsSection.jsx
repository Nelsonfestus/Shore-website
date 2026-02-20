import React, { useState, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '../LanguageContext';

export default function TestimonialsSection() {
  const { t, language } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);

  const testimonials = language === 'en' ? [
    {
      quote: "The Shore Group placed our CFO in 42 days. Their advisory approach surfaced issues we hadn't considered—and the hire exceeded our expectations.",
      author: "Maria Rodriguez",
      role: "CEO",
      company: "TechVentures Global (Series C SaaS)",
      outcome: "42-day placement • 3-year retention",
      avatar: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
    },
    {
      quote: "We moved 60% of engineering to Mexico with their nearshoring guidance. Quality improved while costs dropped 40%. True strategic partnership.",
      author: "James Chen",
      role: "COO",
      company: "Manufacturing Solutions Inc (Industrial)",
      outcome: "40% cost reduction • Quality improved",
      avatar: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)"
    },
    {
      quote: "Their leadership assessment process changed how we develop our bench. We now have succession plans backed by real data, not just opinions.",
      author: "Sophie Laurent",
      role: "CHRO",
      company: "Retail Innovations (Fortune 500)",
      outcome: "95% succession-ready roles identified",
      avatar: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)"
    },
  ] : [
    {
      quote: "The Shore Group colocó a nuestro CFO en 42 días. Su enfoque de asesoría identificó problemas que no habíamos considerado—y la contratación superó nuestras expectativas.",
      author: "Maria Rodriguez",
      role: "CEO",
      company: "TechVentures Global (SaaS Serie C)",
      outcome: "Contratación en 42 días • Retención de 3 años",
      avatar: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
    },
    {
      quote: "Movimos el 60% de ingeniería a México con su guía de nearshoring. La calidad mejoró mientras los costos bajaron 40%. Verdadera asociación estratégica.",
      author: "James Chen",
      role: "COO",
      company: "Manufacturing Solutions Inc (Industrial)",
      outcome: "40% reducción de costos • Calidad mejorada",
      avatar: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)"
    },
    {
      quote: "Su proceso de evaluación de liderazgo cambió cómo desarrollamos nuestro talento. Ahora tenemos planes de sucesión respaldados por datos reales, no solo opiniones.",
      author: "Sophie Laurent",
      role: "CHRO",
      company: "Retail Innovations (Fortune 500)",
      outcome: "95% de roles con sucesión lista identificados",
      avatar: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)"
    },
  ];

  const next = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prev = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="py-24 bg-[#0A1628] relative overflow-hidden">
      {/* Background image - professional collaboration */}
      <div 
        className="absolute inset-0 opacity-15"
        style={{
          backgroundImage: `url("https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=2940&auto=format&fit=crop")`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'grayscale(100%)'
        }}
      />
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0A1628]/95 via-[#0A1628]/85 to-[#0A1628]/95" />
      
      {/* Subtle glow effect */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500 rounded-full blur-[120px]"></div>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            {t.testimonialsTitle}
          </h2>
        </div>

        <Card className="relative overflow-hidden border border-white/10 bg-gradient-to-br from-[#1A2F4A]/90 to-[#0F1B2E]/90 backdrop-blur-xl shadow-2xl shadow-black/20">
          <CardContent className="p-8 md:p-14">
            <div className="flex items-start gap-6 mb-8">
              {/* Avatar with glow */}
              <div className="relative">
                <div className="absolute inset-0 rounded-full blur-md opacity-50" style={{ background: testimonials[activeIndex].avatar }}></div>
                <div 
                  className="relative w-16 h-16 rounded-full flex-shrink-0 ring-2 ring-white/20"
                  style={{ background: testimonials[activeIndex].avatar }}
                />
              </div>
              <Quote className="w-12 h-12 text-blue-500/20" />
            </div>
            
            <div className="flex flex-col">
              <blockquote className="text-xl md:text-2xl text-white leading-relaxed mb-8 font-light">
                "{testimonials[activeIndex].quote}"
              </blockquote>

              <div>
                <div className="h-px w-20 bg-gradient-to-r from-blue-500 via-blue-400 to-transparent mb-5"></div>
                <div className="text-white font-semibold text-lg tracking-wide">
                  {testimonials[activeIndex].author}
                </div>
                <div className="text-gray-400 font-light">
                  {testimonials[activeIndex].role}
                </div>
                <div className="text-blue-400/90 text-sm mt-1.5 font-medium">
                  {testimonials[activeIndex].company}
                </div>
                <div className="inline-flex items-center gap-2 mt-3 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20">
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-400"></div>
                  <span className="text-blue-300/90 text-xs font-medium tracking-wide">
                    {testimonials[activeIndex].outcome}
                  </span>
                </div>
              </div>
            </div>
          </CardContent>

          {/* Navigation */}
          <div className="absolute bottom-8 right-8 flex gap-3">
            <Button
              variant="ghost"
              size="icon"
              onClick={prev}
              className="w-10 h-10 rounded-full bg-white/[0.03] hover:bg-white/10 text-white/70 hover:text-white border border-white/10 hover:border-white/20 transition-all duration-300"
            >
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={next}
              className="w-10 h-10 rounded-full bg-white/[0.03] hover:bg-white/10 text-white/70 hover:text-white border border-white/10 hover:border-white/20 transition-all duration-300"
            >
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>

          {/* Indicators */}
          <div className="flex justify-center gap-3 pb-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`h-1.5 rounded-full transition-all duration-500 ${
                  index === activeIndex 
                    ? 'w-10 bg-gradient-to-r from-blue-400 to-blue-500' 
                    : 'w-1.5 bg-white/20 hover:bg-white/30'
                }`}
              />
            ))}
          </div>
        </Card>

        <style jsx>{`
          @keyframes testimonialFade {
            from {
              opacity: 0;
              transform: translateY(10px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
          .testimonial-fade {
            animation: testimonialFade 0.5s ease-out forwards;
          }
        `}</style>
      </div>
    </section>
  );
}