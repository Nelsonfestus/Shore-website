import React from 'react';
import { Compass, Lightbulb, Rocket, CheckCircle } from 'lucide-react';
import { useLanguage } from '../LanguageContext';

export default function ProcessSection() {
  const { t } = useLanguage();

  const steps = [
    {
      icon: Compass,
      title: t.processStep1,
      description: t.processStep1Desc,
    },
    {
      icon: Lightbulb,
      title: t.processStep2,
      description: t.processStep2Desc,
    },
    {
      icon: Rocket,
      title: t.processStep3,
      description: t.processStep3Desc,
    },
    {
      icon: CheckCircle,
      title: t.processStep4,
      description: t.processStep4Desc,
    },
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-[#0A1628] to-[#0F1B2E] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            {t.ourProcess}
          </h2>
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="hidden lg:block absolute top-16 left-0 right-0 h-1 bg-gradient-to-r from-amber-500/20 via-amber-500 to-amber-500/20"></div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="relative">
                {/* Mobile timeline */}
                {index < steps.length - 1 && (
                  <div className="lg:hidden absolute left-8 top-20 bottom-0 w-0.5 bg-amber-500/30"></div>
                )}

                <div className="relative bg-gradient-to-br from-[#1A2F4A] to-[#0F1B2E] rounded-2xl p-6 border border-amber-500/20 hover:border-amber-500/40 transition-all duration-300 hover:scale-105 group">
                  {/* Step number */}
                  <div className="absolute -top-4 -right-4 w-12 h-12 rounded-full bg-gradient-to-br from-amber-500 to-amber-600 flex items-center justify-center text-gray-900 font-bold text-lg shadow-lg shadow-amber-500/30 group-hover:scale-110 transition-transform">
                    {index + 1}
                  </div>

                  <div className="w-16 h-16 rounded-2xl bg-amber-500/10 flex items-center justify-center mb-4 relative z-10">
                    <step.icon className="w-8 h-8 text-amber-400" />
                  </div>

                  <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
                  <p className="text-gray-400 leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}