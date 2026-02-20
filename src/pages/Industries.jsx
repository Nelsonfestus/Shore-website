import React from 'react';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Factory, Car, Flame, Landmark, Heart, ShoppingBag, Cpu, Truck, FlaskConical, UtensilsCrossed, Building2, Theater } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { useLanguage } from '../components/LanguageContext';

export default function Industries() {
  const { language } = useLanguage();
  const navigate = useNavigate();

  const industries = [
    { 
      icon: Factory, 
      nameEN: 'Industrial & Manufacturing', 
      nameES: 'Industrial y Manufactura',
      gradient: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)'
    },
    { 
      icon: Car, 
      nameEN: 'Automotive & Aerospace', 
      nameES: 'Automotriz y Aeroespacial',
      gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    },
    { 
      icon: Flame, 
      nameEN: 'Energy, Oil & Gas', 
      nameES: 'Energía, Petróleo y Gas',
      gradient: 'linear-gradient(135deg, #30cfd0 0%, #330867 100%)'
    },
    { 
      icon: Landmark, 
      nameEN: 'Financial Services', 
      nameES: 'Servicios Financieros',
      gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'
    },
    { 
      icon: Heart, 
      nameEN: 'Healthcare & Pharma', 
      nameES: 'Salud y Farmacéutica',
      gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'
    },
    { 
      icon: ShoppingBag, 
      nameEN: 'Retail & Consumer', 
      nameES: 'Retail y Consumo',
      gradient: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)'
    },
    { 
      icon: Cpu, 
      nameEN: 'Technology & Telecom', 
      nameES: 'Tecnología y Telecomunicaciones',
      gradient: 'linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)'
    },
    { 
      icon: Truck, 
      nameEN: 'Logistics & Supply Chain', 
      nameES: 'Logística y Cadena de Suministro',
      gradient: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)'
    },
    { 
      icon: FlaskConical, 
      nameEN: 'Chemicals & Materials', 
      nameES: 'Químicos y Materiales',
      gradient: 'linear-gradient(135deg, #84fab0 0%, #8fd3f4 100%)'
    },
    { 
      icon: UtensilsCrossed, 
      nameEN: 'Food & Beverage', 
      nameES: 'Alimentos y Bebidas',
      gradient: 'linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)'
    },
    { 
      icon: Building2, 
      nameEN: 'Construction & Real Estate', 
      nameES: 'Construcción y Bienes Raíces',
      gradient: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)'
    },
    { 
      icon: Theater, 
      nameEN: 'Entertainment & Hospitality', 
      nameES: 'Entretenimiento y Hospitalidad',
      gradient: 'linear-gradient(135deg, #fbc2eb 0%, #a6c1ee 100%)'
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0A1628] to-[#0F1B2E]">
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 right-20 w-96 h-96 bg-amber-500 rounded-full blur-3xl animate-pulse"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <Button
            variant="ghost"
            onClick={() => navigate(createPageUrl('Home'))}
            className="text-gray-300 hover:text-white mb-8 -ml-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            {language === 'en' ? 'Back to Home' : 'Volver al Inicio'}
          </Button>

          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
            {language === 'en' ? 'Our Expertise' : 'Nuestra Experiencia'}
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl leading-relaxed mb-12">
            {language === 'en'
              ? 'Deep industry expertise across 12 key sectors driving global innovation.'
              : 'Experiencia profunda en 12 sectores clave que impulsan la innovación global.'}
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {industries.map((industry, index) => (
              <div
                key={index}
                className="group relative rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 hover:scale-105"
                style={{ aspectRatio: '4/3' }}
              >
                {/* Background gradient */}
                <div 
                  className="absolute inset-0"
                  style={{ background: industry.gradient }}
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent group-hover:from-black/90 transition-all duration-300" />
                
                {/* Content */}
                <div className="absolute inset-0 p-6 flex flex-col justify-end">
                  <industry.icon className="w-10 h-10 text-white mb-3 group-hover:scale-110 transition-transform duration-300" />
                  <h3 className="text-xl font-bold text-white">
                    {language === 'en' ? industry.nameEN : industry.nameES}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}