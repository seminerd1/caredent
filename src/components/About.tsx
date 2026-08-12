import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { 
  Sparkles, 
  ShieldCheck, 
  Award, 
  HeartHandshake, 
  ArrowRight
} from 'lucide-react';
import { TextReveal } from './TextReveal';
import clinicOfficeImg from '../assets/images/modern_clinic_office_1786476791744.jpg';
import doctorCheckingImg from '../assets/images/doctor_checking_patient_1786476779402.jpg';
import clinicFacilityImg from '../assets/images/dental_clinic_facility_1786479995493.jpg';

export const About: React.FC = () => {
  const { lang, t } = useLanguage();

  const features = [
    {
      title: t.about.feature1Title,
      desc: t.about.feature1Desc,
      icon: Sparkles,
    },
    {
      title: t.about.feature2Title,
      desc: t.about.feature2Desc,
      icon: Award,
    },
    {
      title: t.about.feature3Title,
      desc: t.about.feature3Desc,
      icon: HeartHandshake,
    },
    {
      title: t.about.feature4Title,
      desc: t.about.feature4Desc,
      icon: ShieldCheck,
    },
  ];

  return (
    <section id="about" className="py-24 bg-stone-900 text-stone-100 relative overflow-hidden">
      {/* Background Subtle Office Image Overlay */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <img
          src={clinicOfficeImg}
          alt="Modern Caredent Dental Clinic Interior Reception"
          className="w-full h-full object-cover filter blur-sm"
          referrerPolicy="no-referrer"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column - Image Collage */}
          <div className="lg:col-span-6 space-y-4">
            <div className="relative rounded-3xl overflow-hidden border border-stone-800 bg-stone-950 shadow-2xl group">
              <img
                src={clinicOfficeImg}
                alt="Caredent Dental Clinic Modern Reception Area"
                className="w-full h-[380px] sm:h-[420px] object-cover group-hover:scale-103 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950/90 via-transparent to-transparent" />
              
              {/* Badge overlay on image */}
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-stone-900/90 backdrop-blur-md border border-stone-800 text-white">
                <TextReveal delay={0.1}>
                  <p className="text-xs font-semibold text-teal-400 uppercase tracking-wider mb-1">
                    {lang === 'am' ? 'ኬር ዴንት ልዩ የጥርስ ሕክምና ማዕከል' : 'Specialty Dental Standards'}
                  </p>
                  <p className="text-sm font-medium text-stone-200">
                    {lang === 'am'
                      ? 'ዘመናዊ የጥርስ ዲጂታል ኤክስሬይ እና የጀርመን ስታንዳርድ የጠበቀ ማፅጃ በግንባር ቀደምነት'
                      : 'State-of-the-Art Digital Dental Suites & Sterilization in Addis Ababa, Ethiopia'}
                  </p>
                </TextReveal>
              </div>
            </div>

            {/* Sub image preview grid */}
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-2xl overflow-hidden border border-stone-800 h-36 relative">
                <img
                  src={doctorCheckingImg}
                  alt="Dental Specialist Examination and Patient Consultation"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-stone-950/30" />
                <span className="absolute bottom-2 left-3 text-[11px] font-semibold text-white bg-stone-900/90 px-2 py-0.5 rounded">
                  {lang === 'am' ? 'የጥርስ ምርመራ' : 'Dental Consultation'}
                </span>
              </div>

              <div className="rounded-2xl overflow-hidden border border-stone-800 h-36 relative">
                <img
                  src={clinicFacilityImg}
                  alt="3D Digital Dental Laboratory and Scanning Equipment"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-stone-950/30" />
                <span className="absolute bottom-2 left-3 text-[11px] font-semibold text-white bg-stone-900/90 px-2 py-0.5 rounded">
                  {lang === 'am' ? '3D ዲጂታል ላብራቶሪ' : '3D Digital Lab'}
                </span>
              </div>
            </div>
          </div>

          {/* Right Column - Text Content */}
          <div className="lg:col-span-6 space-y-6">
            <TextReveal delay={0.05}>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-500/10 border border-teal-500/30 text-teal-400 text-xs font-semibold uppercase tracking-wider">
                <span>{t.about.badge}</span>
              </div>
            </TextReveal>

            <TextReveal delay={0.1}>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
                {t.about.title}
              </h2>
            </TextReveal>

            <TextReveal delay={0.15}>
              <p className="text-base sm:text-lg text-teal-200 font-medium leading-relaxed">
                {t.about.subtitle}
              </p>
            </TextReveal>

            <TextReveal delay={0.2} className="space-y-4 text-stone-300 text-sm sm:text-base leading-relaxed">
              <p>{t.about.paragraph1}</p>
              <p>{t.about.paragraph2}</p>
            </TextReveal>

            {/* Feature Cards Grid */}
            <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {features.map((feat, idx) => {
                const IconComponent = feat.icon;
                return (
                  <TextReveal key={idx} delay={0.25 + idx * 0.05}>
                    <div className="p-4 rounded-2xl bg-stone-800/80 border border-stone-700/80 hover:border-teal-500/50 transition-all flex items-start gap-3.5">
                      <div className="p-2.5 rounded-xl bg-teal-500/10 text-teal-400 shrink-0">
                        <IconComponent className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-sm font-bold text-white mb-1">{feat.title}</h3>
                        <p className="text-xs text-stone-400 leading-normal">{feat.desc}</p>
                      </div>
                    </div>
                  </TextReveal>
                );
              })}
            </div>

            <TextReveal delay={0.45} className="pt-2">
              <a
                href="#doctors"
                className="inline-flex items-center gap-2 text-sm font-bold text-teal-400 hover:text-teal-300 transition-colors group"
              >
                <span>{t.about.readMoreBtn}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </TextReveal>

          </div>

        </div>
      </div>
    </section>
  );
};

export default About;