import React from 'react';
import { Button } from '@/components/ui/button';
import { Calendar } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { useLanguage } from '../LanguageContext';

export default function EventsBriefingsSection() {
  const { language } = useLanguage();
  const navigate = useNavigate();

  const events = [
    {
      dateEN: 'Jan 15, 2026',
      dateES: '15 Ene 2026',
      titleEN: 'Executive Leadership in the AI Era',
      titleES: 'Liderazgo Ejecutivo en la Era de la IA',
      descEN: 'Navigating talent strategy with emerging technologies',
      descES: 'Navegando estrategia de talento con tecnologías emergentes'
    },
    {
      dateEN: 'Jan 28, 2026',
      dateES: '28 Ene 2026',
      titleEN: 'Nearshoring Masterclass: Mexico Operations',
      titleES: 'Masterclass de Nearshoring: Operaciones en México',
      descEN: 'Building high-performance teams across borders',
      descES: 'Construyendo equipos de alto rendimiento sin fronteras'
    },
    {
      dateEN: 'Feb 10, 2026',
      dateES: '10 Feb 2026',
      titleEN: '2026 Compensation Trends Webinar',
      titleES: 'Webinar de Tendencias de Compensación 2026',
      descEN: 'Executive pay benchmarks and equity structures',
      descES: 'Benchmarks de compensación ejecutiva y estructuras de equity'
    }
  ];

  return (
    <section className="py-16 bg-[#0F1B2E] border-y border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-8 text-center">
          {language === 'en' ? 'Events & Briefings' : 'Eventos y Briefings'}
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {events.map((event, index) => (
            <div
              key={index}
              className="p-6 rounded-xl bg-white/5 border border-white/10 hover:border-amber-500/40 transition-all duration-300"
            >
              <div className="flex items-center gap-2 text-amber-400 text-sm mb-3">
                <Calendar className="w-4 h-4" />
                <span>{language === 'en' ? event.dateEN : event.dateES}</span>
              </div>
              <h3 className="text-white font-semibold text-lg mb-2">
                {language === 'en' ? event.titleEN : event.titleES}
              </h3>
              <p className="text-gray-400 text-sm mb-4">
                {language === 'en' ? event.descEN : event.descES}
              </p>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => navigate(createPageUrl('Home') + '#contact')}
                className="text-amber-400 hover:text-amber-300 hover:bg-amber-500/10 px-0"
              >
                {language === 'en' ? 'Request invite' : 'Solicitar invitación'} →
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}