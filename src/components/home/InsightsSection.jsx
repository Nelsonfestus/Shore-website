import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { useLanguage } from '../LanguageContext';
import ImageAsset from '../ImageAsset';

export default function InsightsSection() {
  const { language } = useLanguage();
  const navigate = useNavigate();

  const insights = [
    {
      titleEN: 'AI in Talent & Leadership',
      titleES: 'IA en Talento y Liderazgo',
      pageName: 'CompensationGuide',
      gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    },
    {
      titleEN: 'Nearshoring Playbooks',
      titleES: 'Playbooks de Nearshoring',
      pageName: 'MxOutlookQ4',
      gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'
    },
    {
      titleEN: 'Executive Compensation & Governance',
      titleES: 'Compensación Ejecutiva y Gobierno Corporativo',
      pageName: 'NearshoringPlaybook',
      gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'
    }
  ];

  return (
    <section className="py-24 bg-[#0F1B2E] relative overflow-hidden border-t border-white/5">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-500 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">
            {language === 'en' ? 'Hiring trends and insights' : 'Tendencias e insights de contratación'}
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {insights.map((insight, index) => (
            <Card
              key={index}
              className="group border-2 border-white/10 bg-gradient-to-br from-[#1A2F4A]/80 to-[#0F1B2E]/80 backdrop-blur-md hover:border-amber-500/40 transition-all duration-300 hover:scale-105 cursor-pointer overflow-hidden"
              onClick={() => navigate(createPageUrl(insight.pageName))}
            >
              {/* Image with gradient placeholder */}
              <div className="relative h-48">
                <div 
                  className="absolute inset-0"
                  style={{ background: insight.gradient }}
                />
                <Badge className="absolute top-4 right-4 bg-amber-500 text-gray-900 border-0">
                  {language === 'en' ? 'Updated monthly' : 'Actualizado mensualmente'}
                </Badge>
              </div>

              <CardHeader>
                <CardTitle className="text-xl text-white group-hover:text-amber-400 transition-colors">
                  {language === 'en' ? insight.titleEN : insight.titleES}
                </CardTitle>
              </CardHeader>

              <CardContent>
                <Button
                  variant="ghost"
                  className="w-full justify-between text-amber-400 hover:text-amber-300 hover:bg-amber-500/10 group/btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate(createPageUrl(insight.pageName));
                  }}
                >
                  {language === 'en' ? 'Read more' : 'Leer más'}
                  <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}