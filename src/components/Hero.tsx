import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { TextReveal } from './TextReveal';
import { Sparkles, Smile, ShieldCheck, ArrowUpRight, Calendar, Award, Star, CheckCircle2 } from 'lucide-react';
import heroBg from '../assets/images/dental_hero_bg_1786478597742.jpg';

interface HeroProps {
  onOpenAppointment?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenAppointment }) => {
  const { lang } = useLanguage();

  return (
    <div className="relative w-full min-h-[100dvh] bg-stone-950 font-sans overflow-x-hidden flex flex-col justify-between">
      
      {/* Edge-to-Edge Hero Card Container */}
      <div className="relative min-h-[100dvh] w-full flex flex-col justify-between p-4 sm:p-8 lg:p-16 text-white shadow-2xl gap-8 sm:gap-12">
        
        {/* Responsive Background Image with Lighter Overlays */}
        <div 
          className="absolute inset-0 bg-cover bg-[position:85%_center] md:bg-center bg-no-repeat z-0 scale-105 transition-all duration-300"
          style={{ backgroundImage: `url(${heroBg})` }}
        >
          {/* Much lighter contrast overlays to let the image show through */}
          <div className="absolute inset-0 bg-stone-950/30 sm:bg-stone-950/15" />
          <div className="absolute inset-0 bg-gradient-to-r from-stone-950/70 via-stone-950/40 sm:via-stone-950/25 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950/60 via-stone-950/20 sm:via-transparent to-transparent" />
        </div>

        {/* Top Section: Headline */}
        <div className="relative z-10 pt-28 sm:pt-32 lg:pt-36 max-w-5xl lg:max-w-7xl space-y-3 sm:space-y-4">
          <TextReveal delay={0.1}>
            <h1 className="text-3xl xs:text-4xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-[90px] font-normal tracking-tight leading-[1.1] text-stone-100 drop-shadow-lg">
              {lang === 'am' ? (
                <>
                  <span className="block">ከፈገግታ ባሻገር።</span>
                  <span className="block text-teal-300 sm:whitespace-nowrap">የጥርስዎን ጤና ይንከባከቡ</span>
                </>
              ) : (
                <>
                  <span className="block">Beyond Smiles.</span>
                  <span className="block text-teal-300 sm:whitespace-nowrap">Take care of your Dental Health</span>
                </>
              )}
            </h1>
          </TextReveal>
        </div>

        {/* Bottom Section: Responsive Grid (Stacked Features & CTA Column) */}
        <div className="relative z-10 pt-4 sm:pt-8 pb-4 sm:pb-6 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-end">
          
          {/* Bottom Left Column: 3 Features */}
          <div className="lg:col-span-6 space-y-3.5 sm:space-y-4">
            
            {/* Feature 1 */}
            <div className="flex items-start gap-3 sm:gap-4 group">
              <div className="p-2 sm:p-2.5 rounded-xl bg-stone-900/85 border border-stone-800 text-stone-200 backdrop-blur-md shrink-0 group-hover:border-teal-500/50 transition-colors">
                <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-teal-300" />
              </div>
              <div className="space-y-0.5">
                <h3 className="text-xs sm:text-sm md:text-base font-medium text-stone-100 tracking-tight">
                  {lang === 'am' ? 'ዘመናዊ የጥርስ ዲጂታል ምርመራ' : 'Real-Time Dental Analysis'}
                </h3>
                <p className="text-[11px] sm:text-xs text-stone-300/80 font-light max-w-sm leading-relaxed">
                  {lang === 'am' 
                    ? 'በዲጂታል ስካነር ፈጣን እና አስተማማኝ የጥርስ ምርመራ ውጤት።' 
                    : 'Fast, digital diagnostic insights without long wait times.'}
                </p>
              </div>
            </div>

            {/* Feature 2 */}
            <div className="flex items-start gap-3 sm:gap-4 group">
              <div className="p-2 sm:p-2.5 rounded-xl bg-stone-900/85 border border-stone-800 text-stone-200 backdrop-blur-md shrink-0 group-hover:border-teal-500/50 transition-colors">
                <Smile className="w-4 h-4 sm:w-5 sm:h-5 text-teal-300" />
              </div>
              <div className="space-y-0.5">
                <h3 className="text-xs sm:text-sm md:text-base font-medium text-stone-100 tracking-tight">
                  {lang === 'am' ? 'ለእርሶ የተሰራ የፈገግታ ዲዛይን' : 'Personalized Smile Insights'}
                </h3>
                <p className="text-[11px] sm:text-xs text-stone-300/80 font-light max-w-sm leading-relaxed">
                  {lang === 'am' 
                    ? 'ለአፍዎ እና ጥርስዎ ተስማሚ የተዘጋጀ የውበት እና የሕክምና አገልግሎት።' 
                    : 'Tailored orthodontic & cosmetic recommendations for your unique smile.'}
                </p>
              </div>
            </div>

            {/* Feature 3 */}
            <div className="flex items-start gap-3 sm:gap-4 group">
              <div className="p-2 sm:p-2.5 rounded-xl bg-stone-900/85 border border-stone-800 text-stone-200 backdrop-blur-md shrink-0 group-hover:border-teal-500/50 transition-colors">
                <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5 text-teal-300" />
              </div>
              <div className="space-y-0.5">
                <h3 className="text-xs sm:text-sm md:text-base font-medium text-stone-100 tracking-tight">
                  {lang === 'am' ? 'ሁለንተናዊ የጥርስ እና የድድ ክትትል' : 'Holistic Oral Health Monitoring'}
                </h3>
                <p className="text-[11px] sm:text-xs text-stone-300/80 font-light max-w-sm leading-relaxed">
                  {lang === 'am' 
                    ? 'የጥርስ፣ ድድ እና መንጋጋ ጤናን በጋራ በማቀናጀት ቀጣይነት ያለው ክትትል::' 
                    : 'Combining preventative, surgical, and aesthetic care for a complete smile.'}
                </p>
              </div>
            </div>

          </div>

          {/* Bottom Right Column: Tagline & Dual CTA Buttons */}
          <div className="lg:col-span-6 lg:justify-self-end space-y-3.5 sm:space-y-4 pt-2 lg:pt-0">
            
            {/* Callout Quote Headline */}
            <h2 className="text-xs sm:text-base lg:text-lg font-serif italic text-white tracking-wide max-w-md leading-snug drop-shadow-sm">
              {lang === 'am' ? (
                <>
                  <span className="block font-medium text-white">የእርስዎ ፈገግታ የጤናዎ መስተዋት ነው</span>
                  <span className="block text-white/90 mt-0.5">በነፃነት እንዲስቁ እንረዳዎታለን።</span>
                </>
              ) : (
                <>
                  <span className="block font-medium text-white">Your smile holds the answers</span>
                  <span className="block text-white/90 mt-0.5">We help you smile freely.</span>
                </>
              )}
            </h2>

            {/* Action Buttons Group */}
            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
              <button
                onClick={onOpenAppointment}
                className="inline-flex items-center gap-2 sm:gap-2.5 bg-teal-500 hover:bg-teal-400 text-stone-950 font-bold px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm shadow-xl transition-all transform hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
              >
                <Calendar className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                <span>{lang === 'am' ? 'ቀጠሮ ያስይዙ' : 'Book Appointment'}</span>
              </button>

              <a
                href="#services"
                className="group inline-flex items-center gap-2 sm:gap-2.5 bg-white/10 hover:bg-white/20 text-white backdrop-blur-md border border-white/30 pl-3.5 sm:pl-4 pr-1.5 py-1.5 rounded-full text-xs font-medium shadow-xl transition-all transform hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
              >
                <span>{lang === 'am' ? 'ተጨማሪ ይመልከቱ' : 'Discover More'}</span>
                <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-white/20 text-white backdrop-blur-sm border border-white/30 flex items-center justify-center group-hover:rotate-45 group-hover:bg-teal-400 group-hover:text-stone-950 transition-all">
                  <ArrowUpRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 stroke-[2.5]" />
                </div>
              </a>
            </div>

          </div>

        </div>

      </div>

      {/* Interactive Intro Stats Highlights Bar (Full-width Overlay Footer) */}
      <div className="relative z-10 w-full px-4 sm:px-8 lg:px-16 pb-6 sm:pb-8 bg-stone-950/90 backdrop-blur-md border-t border-stone-800/60 pt-5 sm:pt-6">
        <div className="w-full grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          <div className="p-3 sm:p-4 rounded-2xl bg-stone-900/80 border border-stone-800 flex items-center gap-2.5 sm:gap-3 shadow-lg">
            <div className="p-2 sm:p-2.5 rounded-xl bg-teal-500/10 text-teal-400 border border-teal-500/20 shrink-0">
              <Smile className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <div>
              <div className="text-base sm:text-xl font-bold text-white">10,000+</div>
              <div className="text-[10px] sm:text-[11px] text-stone-400">
                {lang === 'am' ? 'የታከሙ ህመምተኞች' : 'Happy Patients'}
              </div>
            </div>
          </div>

          <div className="p-3 sm:p-4 rounded-2xl bg-stone-900/80 border border-stone-800 flex items-center gap-2.5 sm:gap-3 shadow-lg">
            <div className="p-2 sm:p-2.5 rounded-xl bg-teal-500/10 text-teal-400 border border-teal-500/20 shrink-0">
              <Award className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <div>
              <div className="text-base sm:text-xl font-bold text-white">15+</div>
              <div className="text-[10px] sm:text-[11px] text-stone-400">
                {lang === 'am' ? 'ስፔሻሊስት ሀኪሞች' : 'Specialist Dentists'}
              </div>
            </div>
          </div>

          <div className="p-3 sm:p-4 rounded-2xl bg-stone-900/80 border border-stone-800 flex items-center gap-2.5 sm:gap-3 shadow-lg">
            <div className="p-2 sm:p-2.5 rounded-xl bg-teal-500/10 text-teal-400 border border-teal-500/20 shrink-0">
              <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <div>
              <div className="text-base sm:text-xl font-bold text-white">100%</div>
              <div className="text-[10px] sm:text-[11px] text-stone-400">
                {lang === 'am' ? 'ዲጂታል ስካነር እና ቴክኖሎጂ' : 'Digital Scanners'}
              </div>
            </div>
          </div>

          <div className="p-3 sm:p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center gap-2.5 sm:gap-3 shadow-lg">
            <div className="p-2 sm:p-2.5 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20 shrink-0">
              <Star className="w-4 h-4 sm:w-5 sm:h-5 fill-amber-400 text-amber-400" />
            </div>
            <div>
              <div className="text-base sm:text-xl font-bold text-white">4.9 / 5.0</div>
              <div className="text-[10px] sm:text-[11px] text-stone-400">
                {lang === 'am' ? 'የሕመምተኞች እርካታ' : 'Patient Rating'}
              </div>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};

export default Hero;