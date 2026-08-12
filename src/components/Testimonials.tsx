import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { TextReveal } from './TextReveal';
import { Star, Quote, CheckCircle2 } from 'lucide-react';

export const Testimonials: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section id="testimonials" className="py-24 bg-stone-900 text-stone-100 relative overflow-hidden">
      {/* Background Image Layer with Dark Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/src/assets/images/modern_clinic_office_1786476791744.jpg"
          alt="Dental Clinic Interior"
          className="w-full h-full object-cover opacity-15 filter blur-[1px]"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-900/90 to-stone-950" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <TextReveal delay={0.05}>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold uppercase tracking-wider">
              <Star className="w-3.5 h-3.5 fill-amber-400" />
              <span>{t.testimonials.badge}</span>
            </div>
          </TextReveal>

          <TextReveal delay={0.1}>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              {t.testimonials.title}
            </h2>
          </TextReveal>

          <TextReveal delay={0.15}>
            <p className="text-base sm:text-lg text-stone-400 font-normal">
              {t.testimonials.subtitle}
            </p>
          </TextReveal>
        </div>

        {/* Testimonial Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {t.testimonials.items.map((item, idx) => (
            <TextReveal key={item.id} delay={0.1 + idx * 0.05}>
              <div
                className="p-8 rounded-3xl bg-stone-850/90 border border-stone-800 shadow-2xl backdrop-blur-md flex flex-col justify-between space-y-6 hover:border-amber-500/40 transition-colors h-full"
              >
                <div className="space-y-4">
                  {/* Rating & Procedure */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1 text-amber-400">
                      {[...Array(item.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-amber-400" />
                      ))}
                    </div>
                    <span className="text-[11px] font-semibold text-teal-300 bg-teal-950/80 px-2.5 py-0.5 rounded-full border border-teal-800/60">
                      {item.procedure}
                    </span>
                  </div>

                  <Quote className="w-8 h-8 text-amber-400/30" />

                  <p className="text-stone-200 text-sm sm:text-base leading-relaxed italic">
                    "{item.comment}"
                  </p>
                </div>

                <div className="pt-4 border-t border-stone-800 flex items-center justify-between">
                  <div>
                    <h4 className="text-sm font-bold text-white flex items-center gap-1.5">
                      {item.name}
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 inline" title="Verified Patient" />
                    </h4>
                    <p className="text-xs text-stone-400">{item.role}</p>
                  </div>
                </div>
              </div>
            </TextReveal>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Testimonials;
