import React from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, Search, ClipboardCheck, TrendingUp, Building2, Globe2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { useLanguage } from '../LanguageContext';

export default function ByNeedSection() {
  const { language } = useLanguage();
  const navigate = useNavigate();

  const needs = [
    {
      icon: Search,
      titleEN: 'Find transformational leaders',
      titleES: 'Encuentra líderes transformacionales',
      page: 'AcquisitionSearch'
    },
    {
      icon: ClipboardCheck,
      titleEN: 'De-risk succession',
      titleES: 'Reduce riesgos de sucesión',
      page: 'Assessment'
    },
    {
      icon: TrendingUp,
      titleEN: 'Elevate leadership performance',
      titleES: 'Eleva el desempeño del liderazgo',
      page: 'LeadershipDevelopment'
    },
    {
      icon: Building2,
      titleEN: 'Navigate restructuring and change',
      titleES: 'Navega reestructuras y cambios',
      page: 'OrganizationalTransformation'
    },
    {
      icon: Globe2,
      titleEN: 'Build nearshore capabilities',
      titleES: 'Construye capacidades nearshore',
      page: 'WorkforceSolutions'
    }
  ];

  return (
    <section className="py-16 bg-[#0A1628] border-y border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-8 text-center">
          {language === 'en' ? 'Solve by need' : 'Resuelve por necesidad'}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {needs.map((need, index) => (
            <button
              key={index}
              onClick={() => navigate(createPageUrl(need.page))}
              className="group p-6 rounded-xl bg-white/5 border border-white/10 hover:border-amber-500/40 hover:bg-white/10 transition-all duration-300 text-left"
            >
              <need.icon className="w-6 h-6 text-amber-400 mb-3" />
              <div className="text-white text-sm font-medium leading-tight group-hover:text-amber-400 transition-colors">
                {language === 'en' ? need.titleEN : need.titleES}
              </div>
              <ArrowRight className="w-4 h-4 text-gray-500 mt-2 group-hover:text-amber-400 group-hover:translate-x-1 transition-all" />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}