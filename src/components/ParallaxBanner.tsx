import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { TextReveal } from './TextReveal';
import { Sparkles, ShieldCheck, ArrowUpRight, Zap, CheckCircle2 } from 'lucide-react';
import parallaxBg1 from '../assets/images/dental_parallax_bg_1786479985280.jpg';
import parallaxBg2 from '../assets/images/dental_parallax_bg2_1786480008640.jpg';

interface ParallaxBannerProps {
  variant?: 'facility' | 'smile';
  onOpenAppointment?: () => void;
}

export const ParallaxBanner: React.FC<ParallaxBannerProps> = ({
  variant = 'facility',
  onOpenAppointment,
}) => {
  const { lang } = useLanguage();

  if (variant === 'facility') {
    return (
      <section className="relative w-full overflow-hidden my-6">
        {/* Static Parallax Background Container */}
        <div
          className="relative min-h-[460px] sm:min-h-[520px] lg:min-h-[580px] w-full bg-fixed bg-cover bg-center flex items-center justify-center p-6 sm:p-12"
          style={{ backgroundImage: `url(${parallaxBg1})` }}
        >
          {/* Dark Overlay with Gradient */}
          <div className="absolute inset-0 bg-stone-950/75 backdrop-blur-[2px]" />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-transparent to-stone-950/80" />

          {/* Floating Glassmorphism Content Card */}
          <div className="relative z-10 max-w-4xl mx-auto text-center space-y-6 sm:space-y-8 bg-stone-900/80 backdrop-blur-md p-8 sm:p-12 rounded-[28px] sm:rounded-[36px] border border-stone-800/90 shadow-2xl">
            
            {/* Top Pill Badge */}
            <TextReveal delay={0.05}>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-teal-500/10 border border-teal-500/30 text-teal-300 text-xs sm:text-sm font-medium">
                <Zap className="w-4 h-4 text-amber-400" />
                <span>
                  {lang === 'am' ? 'ዘመናዊ የጥርስ ዲጂታል ቴክኖሎጂ' : 'Painless Digital Dentistry'}
                </span>
              </div>
            </TextReveal>

            {/* Main Headline */}
            <TextReveal delay={0.1}>
              <h2 className="text-3xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-white leading-tight">
                {lang === 'am' ? (
                  <>
                    በ3D ስካነር እና በሌዘር የተደገፈ <br className="hidden sm:inline" />
                    <span className="text-teal-400 font-semibold">ያለ ህመም የሚሰጥ</span> የጥርስ ሕክምና
                  </>
                ) : (
                  <>
                    Precision Digital Scanning <br className="hidden sm:inline" />
                    <span className="text-teal-400 font-semibold">& Painless Laser Care</span>
                  </>
                )}
              </h2>
            </TextReveal>

            {/* Micro Highlights Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 text-left">
              <TextReveal delay={0.15}>
                <div className="p-4 rounded-2xl bg-stone-950/60 border border-stone-800/80 h-full">
                  <div className="flex items-center gap-2 text-teal-400 font-semibold text-sm mb-1">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>{lang === 'am' ? '3D ዲጂታል ስካነር' : '3D Intraoral Scanner'}</span>
                  </div>
                  <p className="text-xs text-stone-300">
                    {lang === 'am'
                      ? 'አላስፈላጊ ሻጋታ ሳያስፈልግ የጥርስዎን ካርታ በጥቂት ሰከንዶች እናዘጋጃለን።'
                      : 'Instant digital impressions without uncomfortable traditional molds.'}
                  </p>
                </div>
              </TextReveal>

              <TextReveal delay={0.2}>
                <div className="p-4 rounded-2xl bg-stone-950/60 border border-stone-800/80 h-full">
                  <div className="flex items-center gap-2 text-teal-400 font-semibold text-sm mb-1">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>{lang === 'am' ? 'ጀርመን ስታንዳርድ ማፅጃ' : 'Class-B Sterilization'}</span>
                  </div>
                  <p className="text-xs text-stone-300">
                    {lang === 'am'
                      ? 'የታካሚዎቻችንን ደህንነት የሚያረጋግጥ የሆስፒታል ደረጃ መሳሪያዎች ማፅጃ።'
                      : '100% hospital-grade autoclave infection control protocols.'}
                  </p>
                </div>
              </TextReveal>

              <TextReveal delay={0.25}>
                <div className="p-4 rounded-2xl bg-stone-950/60 border border-stone-800/80 h-full">
                  <div className="flex items-center gap-2 text-teal-400 font-semibold text-sm mb-1">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>{lang === 'am' ? 'ያለ ህመም ማደነዝ' : 'Gentle Anesthesia'}</span>
                  </div>
                  <p className="text-xs text-stone-300">
                    {lang === 'am'
                      ? 'የጥርስ ህክምና ፍርሃትን የሚያስቀር ለስላሳ እና ምቹ የማደንዘዣ ዘዴ።'
                      : 'Stress-free care designed to keep you completely comfortable.'}
                  </p>
                </div>
              </TextReveal>
            </div>

            {/* Action CTA */}
            {onOpenAppointment && (
              <TextReveal delay={0.3} className="pt-2">
                <button
                  onClick={onOpenAppointment}
                  className="group inline-flex items-center gap-3 bg-white/10 hover:bg-white/20 text-white backdrop-blur-md border border-white/30 pl-6 pr-2 py-2.5 rounded-full text-xs sm:text-sm font-semibold shadow-2xl transition-all transform hover:scale-105 cursor-pointer"
                >
                  <span>{lang === 'am' ? 'የጥርስ ሕክምና ቀጠሮ ይያዙ' : 'Book Digital Assessment'}</span>
                  <div className="w-8 h-8 rounded-full bg-white/20 text-white backdrop-blur-sm border border-white/30 flex items-center justify-center group-hover:rotate-45 group-hover:bg-teal-400 group-hover:text-stone-950 transition-all">
                    <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
                  </div>
                </button>
              </TextReveal>
            )}

          </div>
        </div>
      </section>
    );
  }

  // Variant: Smile Transformation
  return (
    <section className="relative w-full overflow-hidden my-6">
      {/* Static Parallax Background Container */}
      <div
        className="relative min-h-[420px] sm:min-h-[480px] lg:min-h-[540px] w-full bg-fixed bg-cover bg-center flex items-center justify-center p-6 sm:p-12"
        style={{ backgroundImage: `url(${parallaxBg2})` }}
      >
        {/* Dark Overlay with Gradient */}
        <div className="absolute inset-0 bg-stone-950/75 backdrop-blur-[1px]" />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-transparent to-stone-950/80" />

        {/* Content Box */}
        <div className="relative z-10 max-w-3xl mx-auto text-center space-y-6 bg-stone-950/85 backdrop-blur-md p-8 sm:p-12 rounded-[28px] sm:rounded-[36px] border border-stone-800 shadow-2xl">
          
          <TextReveal delay={0.05}>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-400/10 border border-amber-400/30 text-amber-300 text-xs sm:text-sm font-medium">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>{lang === 'am' ? 'የፈገግታዎ ውበትና ጤና' : 'Your Radiant Smile Starts Here'}</span>
            </div>
          </TextReveal>

          <TextReveal delay={0.1}>
            <h2 className="text-3xl sm:text-5xl font-normal text-white tracking-tight leading-snug">
              {lang === 'am' ? (
                <>
                  በራስ መተማመን የሚያድል <br />
                  <span className="text-teal-400 font-semibold">የተሟላ የጥርስ እና የድድ ሕክምና</span>
                </>
              ) : (
                <>
                  Restore Confidence & Comfort <br />
                  <span className="text-teal-400 font-semibold">With Caredent Dental Specialists</span>
                </>
              )}
            </h2>
          </TextReveal>

          <TextReveal delay={0.15}>
            <p className="text-xs sm:text-sm text-stone-300 max-w-xl mx-auto leading-relaxed">
              {lang === 'am'
                ? 'በአዲስ አበባ በኬር ዴንት የጥርስ ሕክምና ልዩ ማዕከል የጥርስ ተክላ (Implants)፣ ብሬስ፣ የጥርስ ማብራት እና የነርቭ ሕክምናዎችን በአስተማማኝ ባለሙያዎች ያግኙ።'
                : 'Join over 15,000 satisfied patients who trust Caredent Dental Clinic for gentle, precision dental care in Addis Ababa.'}
            </p>
          </TextReveal>

          {onOpenAppointment && (
            <TextReveal delay={0.2} className="pt-2">
              <button
                onClick={onOpenAppointment}
                className="group inline-flex items-center gap-3 bg-white/10 hover:bg-white/20 text-white backdrop-blur-md border border-white/30 pl-6 pr-2 py-2.5 rounded-full text-xs sm:text-sm font-semibold shadow-2xl transition-all transform hover:scale-105 cursor-pointer"
              >
                <span>{lang === 'am' ? 'አሁኑኑ ቀጠሮ ያስይዙ' : 'Schedule Your Consultation'}</span>
                <div className="w-8 h-8 rounded-full bg-white/20 text-white backdrop-blur-sm border border-white/30 flex items-center justify-center group-hover:rotate-45 group-hover:bg-teal-400 group-hover:text-stone-950 transition-all">
                  <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
                </div>
              </button>
            </TextReveal>
          )}

        </div>
      </div>
    </section>
  );
};

export default ParallaxBanner;
