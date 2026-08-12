import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { ToothVector } from './ToothVector';
import { ArrowRight, ShieldCheck } from 'lucide-react';

interface IntroSplashProps {
  onComplete: () => void;
}

export const IntroSplash: React.FC<IntroSplashProps> = ({ onComplete }) => {
  const { lang } = useLanguage();
  const [stage, setStage] = useState<number>(0);
  const [isExiting, setIsExiting] = useState<boolean>(false);

  // Intro text explicitly in English
  const titleText = 'CAREDENT';
  const subtitleText = 'SPECIALITY DENTAL CLINIC';
  const titleLetters = titleText.split('');

  useEffect(() => {
    // Stage 1: Tooth Vector Appears
    const t1 = setTimeout(() => setStage(1), 200);

    // Stage 2: Main Lettering CAREDENT
    const t2 = setTimeout(() => setStage(2), 700);

    // Stage 3: Subtitle SPECIALITY DENTAL CLINIC
    const t3 = setTimeout(() => setStage(3), 1500);

    // Stage 4: Progress Bar
    const t4 = setTimeout(() => setStage(4), 2200);

    // Stage 5: Prepare Exit Fade
    const t5 = setTimeout(() => {
      handleFinish();
    }, 4200);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
      clearTimeout(t5);
    };
  }, [lang]);

  const handleFinish = () => {
    if (isExiting) return;
    setIsExiting(true);
    setTimeout(() => {
      onComplete();
    }, 700); // 700ms smooth fade transition out
  };

  return (
    <div 
      className={`fixed inset-0 z-[200] bg-stone-950 flex flex-col items-center justify-between p-6 sm:p-10 text-white overflow-hidden transition-all duration-700 ease-in-out ${
        isExiting ? 'opacity-0 scale-105 pointer-events-none' : 'opacity-100 scale-100'
      }`}
    >
      {/* Background Lighting Radial Gradients */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-teal-500/15 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-emerald-500/10 rounded-full blur-[90px]" />
        {/* Subtle Grid Pattern Overlay */}
        <div 
          className="absolute inset-0 opacity-[0.03]" 
          style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '24px 24px' }} 
        />
      </div>

      {/* Top Bar Location Header */}
      <div className="w-full max-w-5xl flex items-center justify-start z-10">
        <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-teal-400 font-medium">
          <ShieldCheck className="w-4 h-4 text-teal-400" />
          <span>Addis Ababa, Ethiopia</span>
        </div>
      </div>

      {/* Center Stage: Tooth Vector & Lettering Animation */}
      <div className="relative z-10 my-auto text-center flex flex-col items-center justify-center max-w-3xl space-y-6 sm:space-y-8">
        
        {/* Tooth Vector Icon with Aura */}
        <div 
          className={`transition-all duration-1000 transform ${
            stage >= 1 
              ? 'opacity-100 scale-100 translate-y-0' 
              : 'opacity-0 scale-50 translate-y-8'
          }`}
        >
          <div className="relative p-6 sm:p-8 rounded-3xl bg-stone-900/60 border border-teal-500/30 backdrop-blur-xl shadow-2xl shadow-teal-950/50 group">
            <div className="absolute -inset-1 bg-gradient-to-r from-teal-500/30 to-emerald-500/30 rounded-3xl blur-md opacity-75 group-hover:opacity-100 transition duration-1000 animate-pulse" />
            <ToothVector className="w-16 h-16 sm:w-20 sm:h-20 text-teal-300 relative z-10" glow={true} />
          </div>
        </div>

        {/* Lettering Title: CAREDENT (Letter by Letter Staggered Entrance) */}
        <div className="space-y-3">
          <div className="flex items-center justify-center flex-wrap gap-1 sm:gap-2">
            {titleLetters.map((char, index) => (
              <span
                key={index}
                className={`inline-block text-4xl sm:text-6xl md:text-7xl font-bold font-serif tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-teal-200 via-white to-stone-200 transition-all duration-700 transform ${
                  stage >= 2
                    ? 'opacity-100 translate-y-0 scale-100'
                    : 'opacity-0 translate-y-12 scale-90'
                }`}
                style={{
                  transitionDelay: `${stage >= 2 ? index * 70 : 0}ms`,
                  textShadow: '0 0 20px rgba(45, 212, 191, 0.2)'
                }}
              >
                {char === ' ' ? '\u00A0' : char}
              </span>
            ))}
          </div>

          {/* Subtitle: SPECIALITY DENTAL CLINIC */}
          <div
            className={`transition-all duration-1000 transform ${
              stage >= 3
                ? 'opacity-100 translate-y-0 tracking-[0.25em] sm:tracking-[0.35em]'
                : 'opacity-0 translate-y-6 tracking-normal'
            }`}
          >
            <span className="text-xs sm:text-sm md:text-base font-semibold uppercase text-teal-400/90 inline-block px-3 py-1 rounded-md bg-teal-950/40 border border-teal-500/30 backdrop-blur-md">
              {subtitleText}
            </span>
          </div>
        </div>

        {/* Progress Bar */}
        <div
          className={`space-y-4 pt-2 transition-all duration-1000 transform ${
            stage >= 4 
              ? 'opacity-100 translate-y-0' 
              : 'opacity-0 translate-y-4'
          }`}
        >
          {/* Animated Progress Line */}
          <div className="w-48 sm:w-64 h-1 mx-auto bg-stone-800 rounded-full overflow-hidden relative">
            <div 
              className="h-full bg-gradient-to-r from-teal-500 via-teal-300 to-emerald-400 rounded-full transition-all duration-[2000ms] ease-out"
              style={{ width: stage >= 4 ? '100%' : '0%' }}
            />
          </div>
        </div>

      </div>

      {/* Bottom Action: Skip */}
      <div className="z-10 pb-2">
        <button
          onClick={handleFinish}
          className="group inline-flex items-center gap-3 px-6 py-3 rounded-full bg-teal-500 hover:bg-teal-400 text-stone-950 font-bold text-xs sm:text-sm shadow-xl shadow-teal-500/20 transition-all transform hover:scale-105 active:scale-95 cursor-pointer"
        >
          <span>Skip</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>

    </div>
  );
};

export default IntroSplash;