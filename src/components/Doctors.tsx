import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { TextReveal } from './TextReveal';
import { 
  Calendar, 
  CheckCircle2, 
  GraduationCap, 
  Stethoscope 
} from 'lucide-react';

// Import local doctor images
import doc1 from '../assets/images/doc1.jpg';
import doc2 from '../assets/images/doc2.jpg';
import doc3 from '../assets/images/doc3.jpg';

const doctorImages = [doc1, doc2, doc3];

interface DoctorsProps {
  onBookWithDoctor: (doctorId: string) => void;
}

export const Doctors: React.FC<DoctorsProps> = ({ onBookWithDoctor }) => {
  const { t } = useLanguage();

  return (
    <section id="doctors" className="py-16 sm:py-24 bg-stone-950 text-stone-100 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-4">
          <TextReveal delay={0.05}>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-500/10 border border-teal-500/30 text-teal-400 text-xs font-semibold uppercase tracking-wider">
              <Stethoscope className="w-3.5 h-3.5" />
              <span>{t.doctors.badge}</span>
            </div>
          </TextReveal>

          <TextReveal delay={0.1}>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              {t.doctors.title}
            </h2>
          </TextReveal>

          <TextReveal delay={0.15}>
            <p className="text-base sm:text-lg text-stone-400 font-normal">
              {t.doctors.subtitle}
            </p>
          </TextReveal>
        </div>

        {/* Doctors Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {t.doctors.items.map((doc, idx) => (
            <TextReveal key={doc.id} delay={0.1 + idx * 0.05}>
              <div
                className="group rounded-3xl bg-stone-900 border border-stone-800 hover:border-teal-500/50 shadow-2xl overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 h-full"
              >
                <div>
                  {/* Doctor Image Container */}
                  <div className="relative h-56 xs:h-64 sm:h-72 aspect-[4/3] sm:aspect-auto overflow-hidden bg-stone-800">
                    <img
                      src={doctorImages[idx % doctorImages.length]}
                      alt={doc.name}
                      loading="lazy"
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-stone-900 via-stone-900/20 to-transparent" />

                    <div className="absolute bottom-3 left-4 right-4 sm:bottom-4">
                      <h3 className="text-lg sm:text-xl font-bold text-white">{doc.name}</h3>
                      <p className="text-xs font-semibold text-teal-400">{doc.title}</p>
                    </div>
                  </div>

                  {/* Details */}
                  <div className="p-5 sm:p-6 space-y-4">
                    <div className="space-y-1.5 text-xs text-stone-300">
                      <p className="flex items-center gap-2 font-medium text-stone-200">
                        <GraduationCap className="w-4 h-4 text-indigo-400 shrink-0" />
                        <span>{doc.qualifications}</span>
                      </p>
                      <p className="flex items-center gap-2 font-medium text-stone-300">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span>{doc.specialty}</span>
                      </p>
                    </div>

                    <p className="text-xs sm:text-sm text-stone-400 leading-relaxed border-t border-stone-800 pt-3">
                      {doc.bio}
                    </p>
                  </div>
                </div>

                {/* Action Button */}
                <div className="p-5 sm:p-6 pt-0">
                  <button
                    onClick={() => onBookWithDoctor(doc.id)}
                    className="w-full py-2.5 rounded-xl bg-stone-800 hover:bg-teal-600 text-stone-200 hover:text-white font-semibold text-xs sm:text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>{t.doctors.bookDocBtn}</span>
                  </button>
                </div>
              </div>
            </TextReveal>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Doctors;