import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { ServiceModal } from './ServiceModal';
import { TextReveal } from './TextReveal';
import { 
  Sparkles, 
  Smile, 
  Baby, 
  ShieldAlert, 
  Activity, 
  ArrowRight,
  ChevronRight
} from 'lucide-react';

interface ServicesProps {
  onSelectServiceForBooking: (serviceId: string) => void;
}

export const Services: React.FC<ServicesProps> = ({ onSelectServiceForBooking }) => {
  const { lang, t } = useLanguage();
  const [selectedService, setSelectedService] = useState<any | null>(null);

  const getServiceIcon = (name: string) => {
    switch (name) {
      case 'Sparkles': return <Sparkles className="w-8 h-8 text-teal-400" />;
      case 'Smile': return <Smile className="w-8 h-8 text-emerald-400" />;
      case 'Baby': return <Baby className="w-8 h-8 text-amber-400" />;
      case 'ShieldAlert': return <ShieldAlert className="w-8 h-8 text-rose-400" />;
      case 'Activity': return <Activity className="w-8 h-8 text-indigo-400" />;
      default: return <Sparkles className="w-8 h-8 text-teal-400" />;
    }
  };

  return (
    <section id="services" className="py-24 bg-stone-950 text-stone-100 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <TextReveal delay={0.05}>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-500/10 border border-teal-500/30 text-teal-400 text-xs font-semibold uppercase tracking-wider">
              <span>{t.services.badge}</span>
            </div>
          </TextReveal>

          <TextReveal delay={0.1}>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              {t.services.title}
            </h2>
          </TextReveal>

          <TextReveal delay={0.15}>
            <p className="text-base sm:text-lg text-stone-400 font-normal">
              {t.services.subtitle}
            </p>
          </TextReveal>
        </div>

        {/* Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {t.services.items.map((service, idx) => (
            <TextReveal key={service.id} delay={0.1 + idx * 0.05}>
              <div
                className="group p-6 rounded-3xl bg-stone-900 border border-stone-800 hover:border-teal-500/50 hover:bg-stone-850/90 shadow-xl transition-all duration-300 flex flex-col justify-between hover:-translate-y-1 h-full"
              >
                <div className="space-y-4">
                  {/* Icon Container */}
                  <div className="w-14 h-14 rounded-2xl bg-stone-800 border border-stone-700/80 flex items-center justify-center group-hover:scale-110 group-hover:bg-stone-750 transition-all shadow-inner">
                    {getServiceIcon(service.iconName)}
                  </div>

                  <h3 className="text-xl font-bold text-white group-hover:text-teal-300 transition-colors">
                    {service.title}
                  </h3>

                  <p className="text-stone-400 text-sm leading-relaxed">
                    {service.shortDesc}
                  </p>
                </div>

                {/* Card Footer Buttons */}
                <div className="pt-6 mt-6 border-t border-stone-800/80 flex items-center justify-between gap-3">
                  <button
                    onClick={() => setSelectedService(service)}
                    className="text-xs font-bold text-teal-400 hover:text-teal-300 flex items-center gap-1 transition-colors cursor-pointer"
                  >
                    <span>{t.services.learnMore}</span>
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>

                  <button
                    onClick={() => onSelectServiceForBooking(service.id)}
                    className="px-3.5 py-1.5 rounded-lg bg-teal-950 hover:bg-teal-900 text-teal-300 border border-teal-800/60 text-xs font-semibold transition-colors cursor-pointer"
                  >
                    {lang === 'am' ? 'ቀጠሮ ይያዙ' : 'Book Dental Service'}
                  </button>
                </div>
              </div>
            </TextReveal>
          ))}
        </div>

        {/* Dental Digital Scanner Feature Banner */}
        <div className="mt-16 relative rounded-3xl overflow-hidden border border-stone-800 bg-stone-900 shadow-2xl p-8 lg:p-12">
          <div className="absolute inset-0 z-0 opacity-20">
            <img
              src="/src/assets/images/modern_clinic_office_1786476791744.jpg"
              alt="Dental Suite"
              className="w-full h-full object-cover filter blur-[2px]"
              referrerPolicy="no-referrer"
            />
          </div>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-3 text-left">
              <TextReveal delay={0.05}>
                <span className="text-xs font-bold text-teal-400 uppercase tracking-widest">
                  {lang === 'am' ? 'ዘመናዊ የጥርስ ዲጂታል ቴክኖሎጂ' : 'Painless Digital Dentistry'}
                </span>
              </TextReveal>

              <TextReveal delay={0.1}>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                  {lang === 'am' 
                    ? '3D የጥርስ ስካነር እና የጀርመን ስታንዳርድ የፀረ-ተህዋሲያን ማፅጃ'
                    : '3D Intraoral Scanning, Laser Whitening & German Sterilization'}
                </h3>
              </TextReveal>

              <TextReveal delay={0.15}>
                <p className="text-stone-300 text-sm sm:text-base max-w-2xl">
                  {lang === 'am'
                    ? 'በኬር ዴንት የጥርስ ሕክምና ማዕከል አላስፈላጊ የጥርስ ሻጋታ ሳያስፈልግ በ3D ዲጂታል ስካነር የጥርስዎን ካርታ እናዘጋጃለን።'
                    : 'At Caredent Speciality Dental Clinic, we replace uncomfortable putty impressions with instant 3D digital intraoral scanning for custom crowns, clear aligners, and implants.'}
                </p>
              </TextReveal>
            </div>

            <div className="lg:col-span-4 lg:text-right">
              <button
                onClick={() => onSelectServiceForBooking('implants')}
                className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-teal-500 to-emerald-600 hover:from-teal-400 hover:to-emerald-500 text-white font-semibold text-sm shadow-lg shadow-teal-500/20 inline-flex items-center gap-2 cursor-pointer"
              >
                <span>{lang === 'am' ? 'የጥርስ ምርመራ ይያዙ' : 'Schedule Dental Exam'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

      </div>

      {/* Service Detail Modal */}
      <ServiceModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
        onBookService={(serviceId) => {
          onSelectServiceForBooking(serviceId);
        }}
      />
    </section>
  );
};

export default Services;
