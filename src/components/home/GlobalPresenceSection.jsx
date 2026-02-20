import React from 'react';
import { MapPin, Building2 } from 'lucide-react';
import { useLanguage } from '../LanguageContext';

export default function GlobalPresenceSection() {
  const { t, language } = useLanguage();

  const locations = language === 'en' ? [
    { city: "New York", region: "North America", offices: 3 },
    { city: "London", region: "Europe", offices: 2 },
    { city: "Singapore", region: "Asia Pacific", offices: 1 },
    { city: "São Paulo", region: "Latin America", offices: 2 },
    { city: "Dubai", region: "Middle East", offices: 1 },
    { city: "Mexico City", region: "Latin America", offices: 2 },
  ] : [
    { city: "Nueva York", region: "América del Norte", offices: 3 },
    { city: "Londres", region: "Europa", offices: 2 },
    { city: "Singapur", region: "Asia Pacífico", offices: 1 },
    { city: "São Paulo", region: "América Latina", offices: 2 },
    { city: "Dubái", region: "Medio Oriente", offices: 1 },
    { city: "Ciudad de México", region: "América Latina", offices: 2 },
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-[#0F1B2E] to-[#0A1628]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            {t.globalTitle}
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            {t.globalSubtitle}
          </p>
        </div>

        {/* World map visual representation */}
        <div className="relative mb-16 h-64 md:h-96 rounded-3xl overflow-hidden bg-gradient-to-br from-[#1A2F4A] to-[#0F1B2E] border border-amber-500/20 flex items-center justify-center">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0" style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            }}></div>
          </div>
          <div className="relative z-10 text-center">
            <Building2 className="w-20 h-20 text-amber-400 mx-auto mb-4" />
            <div className="text-6xl font-bold text-white mb-2">45+</div>
            <div className="text-xl text-gray-300">{t.globalMarkets}</div>
          </div>
        </div>

        {/* Locations grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {locations.map((location, index) => (
            <div
              key={index}
              className="group relative p-6 rounded-2xl bg-gradient-to-br from-[#1A2F4A]/50 to-[#0F1B2E]/50 border border-white/10 hover:border-amber-500/40 transition-all duration-300 hover:scale-105 cursor-pointer"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-amber-500/0 to-amber-500/0 group-hover:from-amber-500/10 group-hover:to-transparent rounded-2xl transition-all duration-300"></div>
              
              <div className="relative flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <MapPin className="w-5 h-5 text-amber-400" />
                    <h3 className="text-xl font-bold text-white">{location.city}</h3>
                  </div>
                  <p className="text-gray-400 text-sm mb-2">{location.region}</p>
                  <div className="text-amber-400 text-sm font-semibold">
                    {location.offices} {language === 'en' ? 'Offices' : 'Oficinas'}
                  </div>
                </div>
                <div className="w-12 h-12 rounded-full bg-amber-500/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Building2 className="w-6 h-6 text-amber-400" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}