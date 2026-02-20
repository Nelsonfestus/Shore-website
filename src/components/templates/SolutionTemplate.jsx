import React, { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Target, Users, CheckCircle, ArrowRight, TrendingUp, Building2, Shield, Clock, Globe, ClipboardCheck, Briefcase, Handshake, ShoppingBag, Cpu, Landmark, Factory, HeartPulse, GraduationCap, Building, Check, ArrowUpRight, Car, Droplets, Truck, FlaskConical, Utensils, HardHat, Clapperboard, DollarSign, Zap, FileText, Award, ChevronDown, ChevronRight } from 'lucide-react';
import { useLanguage } from '../LanguageContext';
import { useNavigate, Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import RotatingHeroBackground from '../hero/RotatingHeroBackground';
import SolutionContactSection from './SolutionContactSection';

// Animated Counter Component
function AnimatedCounter({ end, suffix = '', prefix = '', duration = 2500 }) {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          let startTime;
          const animate = (currentTime) => {
            if (!startTime) startTime = currentTime;
            const progress = Math.min((currentTime - startTime) / duration, 1);
            const easeOut = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(easeOut * end));
            if (progress < 1) requestAnimationFrame(animate);
          };
          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [end, duration, hasAnimated]);

  const formatNumber = (num) => {
    if (num >= 1000) return num.toLocaleString();
    return num;
  };

  return <span ref={ref}>{prefix}{formatNumber(count)}{suffix}</span>;
}

// Helper to parse stat value for animation
function parseStatValue(value) {
  // Extract number and suffix/prefix from strings like "95%", "4 Weeks", "1K+", "60+"
  const match = value.match(/^([+]?)(\d+\.?\d*)([A-Za-z%+\s]*)/);
  if (match) {
    const prefix = match[1] || '';
    const num = parseFloat(match[2]);
    const suffix = match[3] || '';
    return { num, suffix, prefix };
  }
  return null;
}

const iconMap = {
    Target,
    Users,
    CheckCircle,
    ArrowRight,
    TrendingUp,
    Building2,
    Shield,
    Clock,
    Globe,
    ClipboardCheck,
    Briefcase,
    Handshake,
    ShoppingBag,
    Cpu,
    Landmark,
    Factory,
    HeartPulse,
    GraduationCap,
    Building,
    Car,
    Droplets,
    Truck,
    FlaskConical,
    Utensils,
    HardHat,
    Clapperboard,
    DollarSign,
    Zap,
    FileText,
    Award,
    // Aliases for better semantic matching
    Government: Landmark,
    Finance: Landmark,
    Retail: ShoppingBag,
    Tech: Cpu,
    Healthcare: HeartPulse,
    Education: GraduationCap,
    Industrial: Factory
  };

export default function SolutionTemplate({ 
  solutionData, 
  overrides = {}, 
  themeColor = 'amber',
  products = []
}) {
  const { language } = useLanguage();
  const navigate = useNavigate();

  // Theme color classes
  const themeClasses = {
    amber: {
      badge: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
      gradient: 'from-amber-500 to-amber-600',
      text: 'text-amber-400',
      hover: 'hover:text-amber-400',
      border: 'border-amber-500/20',
      hoverBorder: 'hover:border-amber-500/40',
      bg: 'bg-amber-500',
      hoverBg: 'hover:bg-amber-600',
      glowFrom: 'from-amber-500/10',
      glowTo: 'to-amber-500/0'
    },
    blue: {
      badge: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
      gradient: 'from-blue-400 to-blue-500',
      text: 'text-blue-400',
      hover: 'hover:text-blue-400',
      border: 'border-blue-500/20',
      hoverBorder: 'hover:border-blue-500/40',
      bg: 'bg-blue-500',
      hoverBg: 'hover:bg-blue-600',
      glowFrom: 'from-blue-500/10',
      glowTo: 'to-blue-500/0'
    },
    purple: {
      badge: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
      gradient: 'from-purple-500 to-purple-600',
      text: 'text-purple-400',
      hover: 'hover:text-purple-400',
      border: 'border-purple-500/20',
      hoverBorder: 'hover:border-purple-500/40',
      bg: 'bg-purple-500',
      hoverBg: 'hover:bg-purple-600',
      glowFrom: 'from-purple-500/10',
      glowTo: 'to-purple-500/0'
    }
  };

  const theme = themeClasses[themeColor] || themeClasses.amber;

  // Merge solution data with overrides
  const hero = overrides.hero || {
    badge: solutionData?.name || { en: 'Solution', es: 'Solución' },
    title: solutionData?.name || { en: 'Our Solution', es: 'Nuestra Solución' },
    subtitle: { en: 'Drive organizational success', es: 'Impulsa el éxito organizacional' },
    description: solutionData?.description || { en: '', es: '' },
    ctaPrimary: { en: 'Get Started', es: 'Comenzar' },
    ctaSecondary: { en: 'Learn More', es: 'Conocer Más' }
  };

  const proofStats = overrides.proofStats || solutionData?.stats || [];

  const overview = overrides.overview || {
    title: { en: 'Overview', es: 'Descripción General' },
    description: { 
      en: 'Comprehensive solutions designed to meet your organizational needs.',
      es: 'Soluciones integrales diseñadas para satisfacer las necesidades de su organización.'
    }
  };

  const benefits = overrides.benefits || null;

  const processSteps = overrides.processSteps || null;
  const industries = overrides.industries || null;

  const finalCTA = overrides.finalCTA || {
    title: { en: 'Ready to Get Started?', es: '¿Listo para Comenzar?' },
    description: { 
      en: "Let's discuss how we can help you achieve your goals.",
      es: 'Hablemos sobre cómo podemos ayudarle a alcanzar sus objetivos.'
    },
    ctaPrimary: { en: 'Contact Us', es: 'Contáctanos' },
    ctaSecondary: { en: 'Schedule a Call', es: 'Agendar una Llamada' }
  };

  // Breadcrumbs data
  const breadcrumbs = overrides.breadcrumbs === null ? null : (overrides.breadcrumbs || [
    { label: { en: 'Home', es: 'Inicio' }, route: 'Home' },
    { label: { en: 'Solutions', es: 'Soluciones' }, route: 'Home' },
    { label: solutionData.name, route: null }
  ]);

  return (
    <div className="bg-gradient-to-b from-[#0A1628] to-[#0F1B2E]">

      <style>{`
        @keyframes shimmer {
          0% { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }
        .animate-shimmer {
          animation: shimmer 8s ease-in-out infinite;
        }
        @keyframes subtlePulse {
          0%, 100% { opacity: 0.03; }
          50% { opacity: 0.06; }
        }
        .animate-subtle-pulse {
          animation: subtlePulse 8s ease-in-out infinite;
        }
        @keyframes lineGlow {
          0%, 100% { opacity: 0.3; transform: scaleX(0.95); }
          50% { opacity: 0.6; transform: scaleX(1); }
        }
        .animate-line-glow {
          animation: lineGlow 4s ease-in-out infinite;
        }
      `}</style>
      {/* Section A: Hero */}
      {overrides.hero?.fullBleed ? (
                    /* Full-bleed centered hero (Outplacement style) */
                    <section className="relative h-[90vh] min-h-[700px] flex items-center justify-center overflow-hidden" aria-label={language === 'en' ? 'Hero section' : 'Sección principal'}>
                      {/* Dynamic rotating backgrounds or single static background */}
                      {overrides.hero.backgroundImages && overrides.hero.backgroundImages.length > 0 ? (
                        <RotatingHeroBackground 
                          backgrounds={overrides.hero.backgroundImages}
                          interval={overrides.hero.rotationInterval || 6000}
                          overlayStyles={overrides.hero.overlayStyles || []}
                        />
                      ) : (
                        <>
                          <div 
                            className="absolute inset-0 bg-cover scale-105"
                            style={{ 
                              backgroundImage: `url('${overrides.hero.backgroundImage}')`,
                              backgroundPosition: 'center 40%'
                            }}
                          />
                          {/* Premium layered overlays */}
                          <div className="absolute inset-0 bg-gradient-to-b from-[#0A1628]/60 via-[#0A1628]/40 to-[#0A1628]/90" />
                          <div className="absolute inset-0 bg-gradient-to-r from-[#0A1628]/50 via-transparent to-[#0A1628]/50" />
                          {/* Vignette effect */}
                          <div className="absolute inset-0" style={{ boxShadow: 'inset 0 0 200px 80px rgba(10, 22, 40, 0.7)' }} />
                          {/* Animated gradient shimmer */}
                          <div className="absolute inset-0 opacity-30 animate-shimmer" style={{ background: `linear-gradient(45deg, transparent 40%, rgba(59, 130, 246, 0.1) 50%, transparent 60%)`, backgroundSize: '200% 200%' }} />
                          {/* Subtle accent line */}
                          <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500/50 to-transparent" />
                        </>
                      )}

          <div className="relative z-10 text-center px-6 max-w-4xl">
                        {/* Premium title with refined typography */}
                        <h1 
                          className="text-5xl md:text-6xl lg:text-7xl font-semibold text-white mb-8 leading-[1.1] tracking-[-0.02em]"
                          style={{ 
                            textShadow: '0 6px 80px rgba(0,0,0,0.9), 0 4px 40px rgba(0,0,0,0.7), 0 2px 15px rgba(0,0,0,0.5), 0 0 150px rgba(59,130,246,0.25)',
                            fontFeatureSettings: '"kern" 1, "liga" 1'
                          }}
                        >
                          {hero.title[language]}
                        </h1>
                        {hero.subtitle && (
                          <p 
                            className="text-lg md:text-xl text-white/90 mb-6 mt-2 max-w-2xl mx-auto leading-relaxed font-light"
                            style={{ 
                              textShadow: '0 4px 50px rgba(0,0,0,0.9), 0 2px 20px rgba(0,0,0,0.7), 0 1px 8px rgba(0,0,0,0.5)',
                              letterSpacing: '0.025em'
                            }}
                          >
                            {hero.subtitle[language]}
                          </p>
                        )}
                                      {hero.description && (
                                        <p 
                                          className="text-base md:text-lg text-white/85 mb-14 max-w-2xl mx-auto leading-relaxed font-light"
                                          style={{ 
                                            textShadow: '0 4px 50px rgba(0,0,0,0.8), 0 2px 20px rgba(0,0,0,0.6), 0 1px 8px rgba(0,0,0,0.5)'
                                          }}
                                        >
                                          {hero.description[language]}
                                        </p>
                                      )}
            <div className="flex flex-wrap gap-5 justify-center">
                                <Button 
                                  size="lg"
                                  className={`${theme.bg} ${theme.hoverBg} text-white font-medium px-10 py-6 text-base tracking-wide shadow-2xl shadow-blue-500/30 transition-all duration-500 rounded-full hover:scale-[1.03] hover:shadow-blue-500/40`}
                                  onClick={() => navigate(createPageUrl('Home') + '#contact')}
                                >
                                  {hero.ctaPrimary[language]}
                                </Button>
                                {hero.ctaSecondary && (
                                  <Button 
                                    size="lg"
                                    variant="outline"
                                    className="bg-white/[0.03] backdrop-blur-md border border-white/20 text-white/90 hover:bg-white hover:text-[#0A1628] font-medium px-10 py-6 text-base tracking-wide transition-all duration-500 rounded-full hover:scale-[1.03]"
                                    onClick={() => navigate(createPageUrl('Home') + '#contact')}
                                  >
                                    {hero.ctaSecondary[language]}
                                  </Button>
                                )}
                              </div>
                              {/* Scroll indicator */}
            </div>
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3">
                                <span className="text-white/40 text-[10px] uppercase tracking-[0.3em] font-light">Scroll</span>
                                <div className="w-5 h-9 rounded-full border border-white/20 flex items-start justify-center p-1.5">
                                  <div className="w-0.5 h-2 bg-white/40 rounded-full animate-bounce" style={{ animationDuration: '2s' }} />
              </div>
            </div>
        </section>
      ) : (
        /* Default centered hero */
        <section className="relative py-32 overflow-hidden" aria-label={language === 'en' ? 'Hero section' : 'Sección principal'}>
          {/* Background Image */}
          {overrides.hero?.backgroundImage && (
            <div className="absolute inset-0">
              <img 
                src={overrides.hero.backgroundImage} 
                alt="" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#0A1628]/95 via-[#0A1628]/85 to-[#0A1628]/70"></div>
            </div>
          )}

          {/* Fallback gradient background */}
          {!overrides.hero?.backgroundImage && (
            <div className="absolute inset-0 opacity-20">
              <div className={`absolute top-20 right-20 w-96 h-96 bg-gradient-to-br ${theme.gradient} rounded-full blur-3xl animate-pulse`}></div>
            </div>
          )}

          <div className="relative z-10 max-w-7xl mx-auto px-6">
            <div className="max-w-4xl mx-auto text-center">
              <Badge className={`mb-4 ${theme.badge}`}>
                {hero.badge[language]}
              </Badge>
              <h1 
                                  className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight tracking-wide"
                                  style={{ textShadow: '0 4px 30px rgba(0,0,0,0.5), 0 2px 10px rgba(0,0,0,0.3)' }}
                                >
                                  {hero.title[language]}
                                </h1>
                                {hero.subtitle && (
                                  <p 
                                    className="text-xl md:text-2xl text-white/80 mb-6 leading-relaxed font-light tracking-widest uppercase"
                                    style={{ textShadow: '0 2px 15px rgba(0,0,0,0.4)' }}
                                  >
                                    {hero.subtitle[language]}
                                  </p>
                                )}
              <p className="text-xl text-gray-300 leading-relaxed mb-8">
                {hero.description[language]}
              </p>
              <div className="flex justify-center">
                <Button 
                  size="lg"
                  onClick={() => navigate(createPageUrl('Home') + '#contact')}
                  className={`${theme.bg} ${theme.hoverBg} text-gray-900 font-semibold px-8`}
                >
                  {hero.ctaPrimary[language]}
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Elegant Section Divider */}
      <div className="relative h-px bg-gradient-to-r from-transparent via-blue-500/30 to-transparent">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-amber-400/20 to-transparent animate-line-glow" />
      </div>

      {/* Section: Overview & Benefits */}
      {overrides.overviewBenefits && (
        <section className="py-24 bg-white">
          <div className="max-w-5xl mx-auto px-6">
            <h2 className="text-4xl font-bold text-slate-900 mb-8 tracking-tight text-center">{overrides.overviewBenefits.title[language]}</h2>
            <p className="text-xl text-slate-700 mb-12 leading-relaxed font-light text-center">{overrides.overviewBenefits.description[language]}</p>

            <div className="grid md:grid-cols-2 gap-6">
              {overrides.overviewBenefits.points.map((point, index) => (
                <div key={index} className="flex items-start gap-4 p-4 rounded-xl bg-white border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-blue-500/10 hover:border-blue-300 hover:scale-[1.02] hover:-translate-y-1 transition-all duration-300">
                  <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center flex-shrink-0 shadow-lg shadow-blue-500/25">
                    <Check className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-slate-700 leading-relaxed pt-1">{point[language]}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Section C: Overview - commented out, appears to be unused
      {overview && (
        <section className="py-20 bg-gradient-to-b from-slate-100 via-slate-50 to-white relative overflow-hidden">
          <div className="absolute inset-0 opacity-[0.02]" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, #000 1px, transparent 0)', backgroundSize: '32px 32px' }} />

          <div className="relative z-10 max-w-6xl mx-auto px-6">
            {overrides.productsHeading && (
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                  {overrides.productsHeading.title[language]}
                </h2>
                {overrides.productsHeading.subtitle && (
                  <p className="text-lg text-gray-600">
                    {overrides.productsHeading.subtitle[language]}
                  </p>
                )}
              </div>
            )}

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product, index) => {
                const colors = [
                  { bg: 'bg-green-500', hover: 'hover:bg-green-600' },
                  { bg: 'bg-purple-500', hover: 'hover:bg-purple-600' },
                  { bg: 'bg-orange-500', hover: 'hover:bg-orange-600' }
                ];
                const color = colors[index % 3];

                return (
                  <div
                    key={index}
                    onClick={() => product.route && navigate(createPageUrl(product.route))}
                    className="group bg-white rounded-xl p-6 border border-gray-200 hover:border-gray-300 hover:shadow-lg transition-all duration-300 cursor-pointer"
                  >
                    <div className={`w-12 h-12 ${color.bg} ${color.hover} rounded-xl flex items-center justify-center mb-4 transition-colors`}>
                      <ArrowRight className="w-6 h-6 text-white" />
                    </div>

                    <h3 className="text-lg font-bold text-gray-900 mb-2">
                      {product.name[language]}
                    </h3>

                    <p className="text-sm text-gray-600 leading-relaxed">
                      {product.tagline ? product.tagline[language] : product.description[language]}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )} */}

      {/* Section B: Proof Stats */}
                  {proofStats.length > 0 && (
                    <section className="py-16 bg-gradient-to-b from-[#F8F6F1] via-[#FAF8F3] to-[#F8F6F1] relative overflow-hidden" aria-label={language === 'en' ? 'Statistics' : 'Estadísticas'}>
                      {/* Subtle geometric pattern overlay */}
                      <div className="absolute inset-0 opacity-[0.02]" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, #000 1px, transparent 0)', backgroundSize: '32px 32px' }} />
                      <div className="max-w-7xl mx-auto px-6">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                          {proofStats.map((stat, index) => {
                            const parsed = parseStatValue(stat.value[language]);
                            return (
                              <div key={index} className="text-center group">
                                <div className={`text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-br ${theme.gradient} mb-2 whitespace-nowrap`}>
                                  {parsed ? (
                                    <AnimatedCounter 
                                      end={parsed.num} 
                                      suffix={parsed.suffix} 
                                      prefix={parsed.prefix}
                                      duration={2500} 
                                    />
                                  ) : (
                                    stat.value[language]
                                  )}
                                </div>
                                <div className="text-sm text-gray-700 font-semibold mb-1 tracking-wide uppercase">
                                  {stat.label[language]}
                                </div>
                                {(stat.caption || stat.sublabel) && (
                                  <div className="text-xs text-gray-500 leading-relaxed">
                                    {(stat.sublabel || stat.caption)[language]}
                                  </div>
                                )}
                                </div>
                                );
                                })}
                                </div>
                                </div>
                                </section>
                                )}



                                {/* Elegant Section Divider */}
                                <div className="relative h-px bg-gradient-to-r from-transparent via-blue-500/30 to-transparent">
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-amber-400/20 to-transparent animate-line-glow" style={{ animationDelay: '2s' }} />
                                </div>



      {/* Section D: Benefits (Overview & Benefits) - Clean Checkmark Layout */}
      {benefits && (
        <section className="py-20 bg-gradient-to-b from-slate-50 to-white relative overflow-hidden">
          {/* Subtle geometric pattern overlay */}
          <div className="absolute inset-0 opacity-[0.015]" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, #000 1px, transparent 0)', backgroundSize: '40px 40px' }} />

          <div className="relative z-10 max-w-5xl mx-auto px-6">
            {/* Centered heading */}
            <div className="text-center mb-8">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                {benefits.title[language]}
              </h2>
              {overview && overview.text && (
                <p className="text-base md:text-lg text-gray-600 leading-relaxed max-w-4xl mx-auto mt-6 font-light">
                  {overview.text[language]}
                </p>
              )}
              {benefits.subtitle && (
                <p className="text-base md:text-lg text-gray-600 leading-relaxed max-w-4xl mx-auto mt-6 font-light">
                  {benefits.subtitle[language]}
                </p>
              )}
            </div>

            {/* Two-column grid with checkmarks */}
            <div className="grid md:grid-cols-2 gap-x-16 gap-y-6 mt-12 max-w-3xl mx-auto">
              {benefits.items.map((benefit, index) => (
                <div key={index} className="flex items-start gap-4 group">
                  {/* Purple checkmark circle */}
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-purple-600 flex items-center justify-center group-hover:bg-purple-700 transition-colors">
                    <CheckCircle className="w-5 h-5 text-white" />
                  </div>

                  {/* Benefit text */}
                  <div className="flex-1 pt-2">
                    <p className="text-gray-700 text-base leading-relaxed">
                      {benefit.label[language]}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Section: Strategic Value - Collapsible Accordion */}
      {overrides.strategicValue && (
        <section className="py-24 bg-gradient-to-b from-[#0A1628] via-[#0F1B2E] to-[#1A2F4A] relative overflow-hidden">
          {/* Ambient glow effects */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[500px] bg-purple-600/5 rounded-full blur-3xl" />
          <div className="absolute top-20 right-20 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl" />

          <div className="relative z-10 max-w-4xl mx-auto px-6">
            {/* Section Header */}
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                {overrides.strategicValue.title[language]}
              </h2>
              {overrides.strategicValue.subtitle && (
                <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
                  {overrides.strategicValue.subtitle[language]}
                </p>
              )}
            </div>

            {/* Accordion - Two Column Grid */}
            <div className="grid md:grid-cols-2 gap-4">
              {overrides.strategicValue.items.map((item, index) => {
                const Icon = iconMap[item.icon] || Target;
                const colors = [
                  { gradient: 'from-purple-500 to-purple-600', iconBg: 'bg-purple-500/15', border: 'border-purple-500/20', hoverBorder: 'hover:border-purple-500/40', text: 'text-purple-400' },
                  { gradient: 'from-blue-500 to-blue-600', iconBg: 'bg-blue-500/15', border: 'border-blue-500/20', hoverBorder: 'hover:border-blue-500/40', text: 'text-blue-400' },
                  { gradient: 'from-teal-500 to-teal-600', iconBg: 'bg-teal-500/15', border: 'border-teal-500/20', hoverBorder: 'hover:border-teal-500/40', text: 'text-teal-400' },
                  { gradient: 'from-amber-500 to-amber-600', iconBg: 'bg-amber-500/15', border: 'border-amber-500/20', hoverBorder: 'hover:border-amber-500/40', text: 'text-amber-400' },
                  { gradient: 'from-rose-500 to-rose-600', iconBg: 'bg-rose-500/15', border: 'border-rose-500/20', hoverBorder: 'hover:border-rose-500/40', text: 'text-rose-400' },
                ];
                const color = colors[index % 5];
                const [isOpen, setIsOpen] = React.useState(false);

                return (
                  <div 
                    key={index}
                    className={`bg-white/5 rounded-xl border ${color.border} ${color.hoverBorder} transition-all duration-300 overflow-hidden`}
                  >
                    <button
                      onClick={() => setIsOpen(!isOpen)}
                      className="w-full flex items-center gap-4 p-5 text-left hover:bg-white/5 transition-colors"
                    >
                      {/* Icon */}
                      <div className={`flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br ${color.gradient} flex items-center justify-center shadow-lg`}>
                        <Icon className="w-6 h-6 text-white" />
                      </div>

                      {/* Title */}
                      <h3 className={`${color.text} font-bold text-lg flex-1 leading-tight`}>
                        {item.label[language]}
                      </h3>

                      {/* Chevron */}
                      <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform duration-300 flex-shrink-0 ${isOpen ? 'rotate-180' : ''}`} />
                    </button>

                    {/* Collapsible content */}
                    <div className={`overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-96' : 'max-h-0'}`}>
                      <div className="px-5 pb-5 pl-[84px]">
                        <p className="text-gray-300 leading-relaxed">
                          {item.description[language]}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Elegant Section Divider */}
      {benefits && processSteps && (
        <div className="relative h-px bg-gradient-to-r from-transparent via-blue-500/20 to-transparent">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-amber-400/15 to-transparent animate-line-glow" style={{ animationDelay: '1s' }} />
        </div>
      )}

      {/* Section F: Process Steps - Collapsible Accordion */}
      {processSteps && (
        <section className="py-24 bg-gradient-to-b from-[#0F2847] via-[#132E4D] to-[#0F2847] relative overflow-hidden">
          {/* Ambient glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[500px] bg-blue-600/8 rounded-full blur-3xl" />
          <div className="absolute top-20 right-20 w-64 h-64 bg-amber-500/5 rounded-full blur-3xl" />

          <div className="relative z-10 max-w-5xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                {processSteps.title[language]}
              </h2>
              {processSteps.subtitle && (
                <p className="text-lg text-gray-300 max-w-3xl mx-auto leading-relaxed">
                  {processSteps.subtitle[language]}
                </p>
              )}
            </div>

            {/* Accordion with collapsible steps */}
            <div className="space-y-4">
              {processSteps.steps.map((step, index) => {
                const colors = [
                  { ring: 'ring-blue-500/40', text: 'text-blue-400', bg: 'bg-blue-500/15', border: 'border-blue-500/20', hoverBorder: 'hover:border-blue-500/40' },
                  { ring: 'ring-amber-500/40', text: 'text-amber-400', bg: 'bg-amber-500/15', border: 'border-amber-500/20', hoverBorder: 'hover:border-amber-500/40' },
                  { ring: 'ring-teal-500/40', text: 'text-teal-400', bg: 'bg-teal-500/15', border: 'border-teal-500/20', hoverBorder: 'hover:border-teal-500/40' },
                  { ring: 'ring-purple-500/40', text: 'text-purple-400', bg: 'bg-purple-500/15', border: 'border-purple-500/20', hoverBorder: 'hover:border-purple-500/40' },
                  { ring: 'ring-rose-500/40', text: 'text-rose-400', bg: 'bg-rose-500/15', border: 'border-rose-500/20', hoverBorder: 'hover:border-rose-500/40' },
                  { ring: 'ring-emerald-500/40', text: 'text-emerald-400', bg: 'bg-emerald-500/15', border: 'border-emerald-500/20', hoverBorder: 'hover:border-emerald-500/40' },
                ];
                const color = colors[index % 6];
                const [isOpen, setIsOpen] = React.useState(false);

                return (
                  <div key={index} className={`bg-white/5 rounded-xl border ${color.border} ${color.hoverBorder} transition-all duration-300 overflow-hidden`}>
                    <button
                      onClick={() => setIsOpen(!isOpen)}
                      className="w-full flex items-center gap-4 p-5 text-left hover:bg-white/5 transition-colors"
                    >
                      {/* Number badge */}
                      <div className="flex-shrink-0">
                        <div className={`relative w-12 h-12`}>
                          <div className={`absolute inset-0 rounded-full ${color.ring} ring-2`} />
                          <div className={`absolute inset-1 rounded-full ${color.bg}`} />
                          <div className={`absolute inset-2.5 rounded-full bg-[#101D2E] flex items-center justify-center`}>
                            <span className={`${color.text} font-bold text-base`}>{index + 1}</span>
                          </div>
                        </div>
                      </div>

                      {/* Title */}
                      <h3 className={`${color.text} font-bold text-lg flex-1 leading-tight`}>
                        {step.title[language]}
                      </h3>

                      {/* Chevron */}
                      <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform duration-300 flex-shrink-0 ${isOpen ? 'rotate-180' : ''}`} />
                    </button>

                    {/* Collapsible content */}
                    <div className={`overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-96' : 'max-h-0'}`}>
                      <div className="px-5 pb-5 pl-20">
                        <p className="text-gray-300 text-base leading-relaxed">
                          {step.description[language]}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Section G: Industry Expertise */}
      {industries && (
        <section className="py-20 bg-[#0F1B2E] relative overflow-hidden">
          {/* Subtle background image */}
          <div 
            className="absolute inset-0 bg-cover bg-center opacity-[0.04]"
            style={{ 
              backgroundImage: `url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920&q=80')`,
              filter: 'grayscale(100%)'
            }}
          />
          {/* Subtle radial gradient */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.05)_0%,transparent_70%)]" />
          <div className="relative z-10 max-w-7xl mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                {industries.title[language]}
              </h2>
              {industries.subtitle && (
                <p className="text-xl text-gray-400 max-w-3xl mx-auto">
                  {industries.subtitle[language]}
                </p>
              )}
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {industries.items.map((industry, index) => {
                const Icon = industry.icon ? iconMap[industry.icon] : Building2;
                return (
                  <div
                    key={index}
                    className={`p-6 rounded-xl bg-white/5 border ${theme.border} hover:bg-white/10 hover:border-amber-400/20 hover:shadow-[0_0_30px_rgba(251,191,36,0.05)] transition-all duration-500 text-center group hover:-translate-y-1`}
                  >
                    <div className={`w-14 h-14 mx-auto mb-4 rounded-xl bg-gradient-to-br ${theme.glowFrom} ${theme.glowTo} flex items-center justify-center group-hover:scale-110 group-hover:shadow-[0_0_20px_rgba(251,191,36,0.15)] transition-all duration-300`}>
                      <Icon className={`w-7 h-7 ${theme.text} group-hover:text-amber-400 transition-colors duration-300`} />
                    </div>
                    <h3 className={`${theme.text} font-bold text-xs tracking-wider mb-2 group-hover:text-amber-400 transition-colors duration-300`}>
                      {industry.title[language]}
                    </h3>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      {industry.description[language]}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Section E: Products/Services Grid - Related Services */}
      {products.length > 0 && (
        <section className="py-20 bg-gradient-to-b from-[#0A1628] via-[#0F1B2E] to-[#0A1628] relative overflow-hidden">
          {/* Ambient glow effects */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[500px] bg-blue-600/5 rounded-full blur-3xl" />
          <div className="absolute top-20 right-20 w-64 h-64 bg-purple-500/5 rounded-full blur-3xl" />
          
          <div className="relative z-10 max-w-7xl mx-auto px-6">
            {overrides.productsHeading && (
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                  {overrides.productsHeading.title[language]}
                </h2>
                {overrides.productsHeading.subtitle && (
                  <p className="text-lg text-gray-300 max-w-3xl mx-auto">
                    {overrides.productsHeading.subtitle[language]}
                  </p>
                )}
              </div>
            )}
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {products.map((product, index) => {
                // If product has image/badge/features, render detailed card (Solution page style)
                const isDetailedCard = product.image || product.badge || product.features;
                
                if (isDetailedCard) {
                  const badges = [
                    { label: { en: 'EXECUTIVE', es: 'EJECUTIVO' }, gradient: 'from-blue-400 to-blue-500' },
                    { label: { en: 'PROFESSIONAL', es: 'PROFESIONAL' }, gradient: 'from-green-400 to-green-500' },
                    { label: { en: 'INTELLIGENCE', es: 'INTELIGENCIA' }, gradient: 'from-purple-400 to-purple-500' },
                    { label: { en: 'SCALABLE', es: 'ESCALABLE' }, gradient: 'from-orange-400 to-orange-500' },
                    { label: { en: 'URGENT', es: 'URGENTE' }, gradient: 'from-red-400 to-red-500' }
                  ];
                  const badge = product.badge || badges[index % 5].label;
                  const badgeGradient = product.badgeColor || badges[index % 5].gradient;
                  
                  return (
                    <div
                      key={index}
                      onClick={() => product.route && navigate(createPageUrl(product.route))}
                      className="group bg-gradient-to-br from-[#0F1B2E] to-[#1A2F4A] rounded-2xl overflow-hidden border-2 border-white/10 hover:border-blue-400/60 transition-all duration-700 cursor-pointer relative"
                      style={{
                        transform: 'translateZ(0)',
                        transition: 'all 0.7s cubic-bezier(0.4, 0, 0.2, 1)',
                        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.transform = 'translateY(-12px) translateZ(0) scale(1.03)';
                        e.currentTarget.style.boxShadow = '0 30px 70px -12px rgba(59, 130, 246, 0.35), 0 0 0 2px rgba(59, 130, 246, 0.2), inset 0 1px 0 0 rgba(255, 255, 255, 0.05)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.transform = 'translateY(0) translateZ(0) scale(1)';
                        e.currentTarget.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.3)';
                      }}
                    >
                      {/* Image */}
                      <div className="relative h-44 overflow-hidden">
                        <img 
                          src={product.image} 
                          alt={product.name[language]}
                          className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.15]"
                          style={{ transformOrigin: 'center center' }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0F1B2E] via-[#0F1B2E]/50 to-transparent transition-opacity duration-700 group-hover:opacity-95" />
                        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/0 via-transparent to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

                        {/* Badge */}
                        <div className="absolute top-5 left-5">
                          <div className={`px-4 py-1.5 rounded-full text-[11px] font-bold tracking-[0.15em] bg-gradient-to-r ${badgeGradient} text-white shadow-xl uppercase`}>
                            {badge[language]}
                          </div>
                        </div>
                      </div>
                      
                      {/* Content */}
                      <div className="p-5 flex flex-col h-full">
                        {/* Tagline */}
                        {product.tagline && (
                          <p className="text-blue-300/70 text-sm italic mb-2 font-light tracking-wide">
                            {product.tagline[language]}
                          </p>
                        )}

                        {/* Title */}
                        <h3 className="text-xl font-bold text-white mb-3 group-hover:text-blue-300 transition-colors duration-300 leading-tight">
                          {product.name[language]}
                        </h3>

                        {/* Description */}
                        <p className="text-gray-400 text-sm leading-relaxed mb-4">
                          {product.description[language]}
                        </p>

                        {/* Features with lightning/check icons */}
                        {product.features && (
                          <div className="space-y-2.5 mb-5 flex-grow">
                            {product.features.map((feature, idx) => (
                              <div key={idx} className="flex items-start gap-2.5">
                                <div className="flex-shrink-0 w-5 h-5 rounded-md bg-blue-500/10 flex items-center justify-center">
                                  <Check className="w-3.5 h-3.5 text-blue-400" />
                                </div>
                                <span className="text-gray-300 text-sm leading-relaxed">{feature[language]}</span>
                              </div>
                            ))}
                          </div>
                        )}

                        {/* Arrow Button */}
                        <div className="flex justify-end mt-auto">
                          <div className="w-12 h-12 rounded-full bg-blue-500 flex items-center justify-center transition-all duration-500 shadow-lg shadow-blue-500/40 group-hover:shadow-blue-400/60 group-hover:shadow-2xl group-hover:bg-blue-400 group-hover:scale-110">
                            <ArrowUpRight className="w-5 h-5 text-white transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1" />
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                }
                
                // Simple card style for service pages
                const iconColors = ['bg-green-500', 'bg-blue-500', 'bg-teal-500', 'bg-orange-500', 'bg-purple-500', 'bg-red-500'];
                const iconColor = product.iconColor || iconColors[index % iconColors.length];
                
                return (
                  <div
                    key={index}
                    onClick={() => product.route && navigate(createPageUrl(product.route))}
                    className="group bg-white rounded-xl p-6 border border-gray-200 hover:border-blue-300 transition-all duration-700 cursor-pointer relative"
                    style={{
                      transform: 'translateZ(0)',
                      transition: 'all 0.7s cubic-bezier(0.4, 0, 0.2, 1)'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateY(-8px) translateZ(0) scale(1.02)';
                      e.currentTarget.style.boxShadow = '0 25px 60px -12px rgba(59, 130, 246, 0.15), 0 10px 30px -10px rgba(0, 0, 0, 0.1)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateY(0) translateZ(0) scale(1)';
                      e.currentTarget.style.boxShadow = 'none';
                    }}
                  >
                    {/* Icon */}
                    <div className={`w-12 h-12 ${iconColor} rounded-lg flex items-center justify-center mb-4 transition-all duration-500 shadow-lg group-hover:shadow-xl group-hover:scale-110 group-hover:-rotate-3`}>
                      <ArrowRight className="w-6 h-6 text-white transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>

                    {/* Title */}
                    <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors duration-300">
                      {product.name[language]}
                    </h3>

                    {/* Tagline */}
                    <p className="text-sm text-gray-500 mb-3 font-medium transition-colors duration-300 group-hover:text-gray-700">
                      {product.tagline[language]}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Section H: Contact Form */}
      <SolutionContactSection variant={overrides.contactVariant || 'executive'} />
    </div>
  );
}