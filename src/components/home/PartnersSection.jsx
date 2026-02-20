import React from 'react';
import { useLanguage } from '../LanguageContext';

export default function PartnersSection() {
  const { t } = useLanguage();

  // Partner logos - using placeholder text for demonstration
  const partners = [
    "Odgers Berndtson",
    "Korn Ferry",
    "Spencer Stuart",
    "Russell Reynolds",
    "Heidrick & Struggles",
    "Egon Zehnder",
  ];

  return (
    <section className="py-24 bg-[#0A1628]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            {t.partnersTitle}
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            {t.partnersSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {partners.map((partner, index) => (
            <div
              key={index}
              className="group relative aspect-square rounded-2xl bg-gradient-to-br from-white/5 to-white/0 border border-white/10 hover:border-amber-500/40 flex items-center justify-center p-6 transition-all duration-300 hover:scale-105 cursor-pointer"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-amber-500/0 to-amber-500/0 group-hover:from-amber-500/5 group-hover:to-transparent rounded-2xl transition-all duration-300"></div>
              <div className="relative text-center">
                <div className="text-white/60 group-hover:text-white font-semibold text-sm transition-colors">
                  {partner}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Trust indicators */}
        <div className="mt-16 grid md:grid-cols-3 gap-8 text-center">
          <div className="p-6">
            <div className="text-4xl font-bold text-amber-400 mb-2">ISO 9001</div>
            <div className="text-gray-400">Certified Quality Management</div>
          </div>
          <div className="p-6">
            <div className="text-4xl font-bold text-amber-400 mb-2">AESC</div>
            <div className="text-gray-400">Member Association</div>
          </div>
          <div className="p-6">
            <div className="text-4xl font-bold text-amber-400 mb-2">BBB A+</div>
            <div className="text-gray-400">Business Rating</div>
          </div>
        </div>
      </div>
    </section>
  );
}