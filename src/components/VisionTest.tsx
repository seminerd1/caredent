import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { TextReveal } from './TextReveal';
import { 
  Sparkles, 
  CheckCircle2, 
  RotateCcw, 
  Calendar, 
  ArrowRight,
  Smile,
  ShieldCheck,
  AlertCircle
} from 'lucide-react';

interface VisionTestProps {
  onOpenAppointment: () => void;
}

export const VisionTest: React.FC<VisionTestProps> = ({ onOpenAppointment }) => {
  const { lang, t } = useLanguage();

  const [step, setStep] = useState<number>(0); // 0: Start, 1: Sensitivity, 2: Gum Health, 3: Goal, 4: Result
  const [sensitivity, setSensitivity] = useState<string>('');
  const [gumHealth, setGumHealth] = useState<string>('');
  const [goal, setGoal] = useState<string>('');

  const resetTest = () => {
    setStep(0);
    setSensitivity('');
    setGumHealth('');
    setGoal('');
  };

  const handleFinish = () => {
    setStep(4);
  };

  return (
    <section id="vision-test" className="py-24 bg-stone-900 text-stone-100 relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <TextReveal delay={0.05}>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-500/10 border border-teal-500/30 text-teal-400 text-xs font-semibold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{t.visionTest.badge}</span>
            </div>
          </TextReveal>

          <TextReveal delay={0.1}>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              {t.visionTest.title}
            </h2>
          </TextReveal>

          <TextReveal delay={0.15}>
            <p className="text-stone-400 text-sm sm:text-base">
              {t.visionTest.subtitle}
            </p>
          </TextReveal>
        </div>

        {/* Interactive Screener Box */}
        <div className="p-6 sm:p-10 rounded-3xl bg-stone-850/90 border border-stone-800 shadow-2xl backdrop-blur-xl">
          
          {/* STEP 0: Intro */}
          {step === 0 && (
            <div className="text-center space-y-6 py-6">
              <div className="w-20 h-20 mx-auto rounded-full bg-teal-500/20 border border-teal-500/30 flex items-center justify-center text-teal-400">
                <Smile className="w-10 h-10 animate-pulse" />
              </div>
              <div className="space-y-2">
                <h3 className="text-2xl font-bold text-white">
                  {lang === 'am' ? 'የ1-ደቂቃ የጥርስ እና የፈገግታ መፈተሻ' : 'Online Dental & Smile Screener'}
                </h3>
                <p className="text-stone-300 text-sm max-w-md mx-auto">
                  {lang === 'am' 
                    ? 'ጥያቄዎችን በመመለስ ስለ ጥርስዎ ጤንነት እና ፈገግታ ፈጣን መረጃ ያግኙ::' 
                    : 'Takes under 60 seconds. Learn if you could benefit from professional teeth whitening, scaling, or orthodontic aligners.'}
                </p>
              </div>
              <button
                onClick={() => setStep(1)}
                id="start-dental-test-btn"
                className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-teal-500 to-emerald-600 hover:from-teal-400 hover:to-emerald-500 text-white font-semibold text-base shadow-lg shadow-teal-500/20 inline-flex items-center gap-2.5 cursor-pointer"
              >
                <span>{t.visionTest.startBtn}</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          )}

          {/* STEP 1: Sensitivity Check */}
          {step === 1 && (
            <div className="space-y-6 animate-in fade-in duration-300">
              <div className="flex items-center justify-between border-b border-stone-800 pb-4">
                <span className="text-xs font-bold text-teal-400 uppercase tracking-wider">
                  {lang === 'am' ? 'ደረጃ 1 ከ 3' : 'Step 1 of 3'}
                </span>
                <span className="text-xs text-stone-400 font-mono">Tooth Sensitivity</span>
              </div>

              <div className="text-center space-y-4">
                <h3 className="text-lg font-bold text-white">{t.visionTest.step1Title}</h3>
                <p className="text-xs sm:text-sm text-stone-300">{t.visionTest.step1Desc}</p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 my-6">
                  {[
                    { label: lang === 'am' ? 'አዘውትሮ ይሰማኛል' : 'Frequent Sensitivity', val: 'frequent' },
                    { label: lang === 'am' ? 'አልፎ አልፎ' : 'Occasional Sensitivity', val: 'occasional' },
                    { label: lang === 'am' ? 'ምንም አይሰማኝም' : 'No Sensitivity', val: 'none' },
                  ].map((opt) => (
                    <button
                      key={opt.val}
                      onClick={() => setSensitivity(opt.val)}
                      className={`p-4 rounded-2xl border text-sm font-semibold transition-all cursor-pointer ${
                        sensitivity === opt.val
                          ? 'bg-teal-500/20 border-teal-400 text-teal-200'
                          : 'bg-stone-800/80 border-stone-700 text-stone-300 hover:border-teal-500/50'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex justify-between items-center pt-4 border-t border-stone-800">
                <button
                  onClick={() => setStep(0)}
                  className="px-4 py-2 text-xs font-semibold text-stone-400 hover:text-white"
                >
                  Back
                </button>
                <button
                  disabled={!sensitivity}
                  onClick={() => setStep(2)}
                  className="px-6 py-2.5 rounded-xl bg-teal-500 hover:bg-teal-400 disabled:opacity-50 text-white font-semibold text-sm cursor-pointer flex items-center gap-2"
                >
                  <span>Next Step</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: Gum Health */}
          {step === 2 && (
            <div className="space-y-6 animate-in fade-in duration-300">
              <div className="flex items-center justify-between border-b border-stone-800 pb-4">
                <span className="text-xs font-bold text-teal-400 uppercase tracking-wider">
                  {lang === 'am' ? 'ደረጃ 2 ከ 3' : 'Step 2 of 3'}
                </span>
                <span className="text-xs text-stone-400 font-mono">Gum Health</span>
              </div>

              <div className="text-center space-y-4">
                <h3 className="text-lg font-bold text-white">{t.visionTest.step2Title}</h3>
                <p className="text-xs sm:text-sm text-stone-300">{t.visionTest.step2Desc}</p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 my-6">
                  {[
                    { label: lang === 'am' ? 'አዎ ደም ይወጣል' : 'Yes, Bleeds Often', val: 'yes' },
                    { label: lang === 'am' ? 'አልፎ አልፎ ብቻ' : 'Rarely / Sometimes', val: 'sometimes' },
                    { label: lang === 'am' ? 'በጭራሽ ደም አይወጣም' : 'No Bleeding', val: 'no' },
                  ].map((opt) => (
                    <button
                      key={opt.val}
                      onClick={() => setGumHealth(opt.val)}
                      className={`p-4 rounded-2xl border text-sm font-semibold transition-all cursor-pointer ${
                        gumHealth === opt.val
                          ? 'bg-teal-500/20 border-teal-400 text-teal-200'
                          : 'bg-stone-800/80 border-stone-700 text-stone-300 hover:border-teal-500/50'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex justify-between items-center pt-4 border-t border-stone-800">
                <button
                  onClick={() => setStep(1)}
                  className="px-4 py-2 text-xs font-semibold text-stone-400 hover:text-white"
                >
                  Back
                </button>
                <button
                  disabled={!gumHealth}
                  onClick={() => setStep(3)}
                  className="px-6 py-2.5 rounded-xl bg-teal-500 hover:bg-teal-400 disabled:opacity-50 text-white font-semibold text-sm cursor-pointer flex items-center gap-2"
                >
                  <span>Next Step</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: Goals */}
          {step === 3 && (
            <div className="space-y-6 animate-in fade-in duration-300">
              <div className="flex items-center justify-between border-b border-stone-800 pb-4">
                <span className="text-xs font-bold text-teal-400 uppercase tracking-wider">
                  {lang === 'am' ? 'ደረጃ 3 ከ 3' : 'Step 3 of 3'}
                </span>
                <span className="text-xs text-stone-400 font-mono">Smile Goals</span>
              </div>

              <div className="text-center space-y-4">
                <h3 className="text-lg font-bold text-white">{t.visionTest.step3Title}</h3>
                <p className="text-xs sm:text-sm text-stone-300">{t.visionTest.step3Desc}</p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 my-6">
                  {[
                    { label: lang === 'am' ? 'ጥርስ ማብራት (Teeth Whitening)' : 'Whiter Teeth (Teeth Whitening)', val: 'whitening' },
                    { label: lang === 'am' ? 'ጥርስ ማስተካከያ (Braces / Aligners)' : 'Straighter Teeth (Braces / Aligners)', val: 'braces' },
                    { label: lang === 'am' ? 'የወለቀ ጥርስ መተካት (Dental Implants)' : 'Replace Missing Teeth (Implants)', val: 'implants' },
                    { label: lang === 'am' ? 'የጥርስ ማፅዳትና መደበኛ ምርመራ' : 'Routine Cleaning & Checkup', val: 'cleaning' },
                  ].map((opt) => (
                    <button
                      key={opt.val}
                      onClick={() => setGoal(opt.val)}
                      className={`p-4 rounded-2xl border text-sm font-semibold transition-all cursor-pointer ${
                        goal === opt.val
                          ? 'bg-teal-500/20 border-teal-400 text-teal-200'
                          : 'bg-stone-800/80 border-stone-700 text-stone-300 hover:border-teal-500/50'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex justify-between items-center pt-4 border-t border-stone-800">
                <button
                  onClick={() => setStep(2)}
                  className="px-4 py-2 text-xs font-semibold text-stone-400 hover:text-white"
                >
                  Back
                </button>
                <button
                  disabled={!goal}
                  onClick={handleFinish}
                  className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-teal-500 to-emerald-600 text-white font-semibold text-sm cursor-pointer flex items-center gap-2 shadow-lg"
                >
                  <span>See Results</span>
                  <CheckCircle2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 4: Results */}
          {step === 4 && (
            <div className="text-center space-y-6 py-4 animate-in fade-in duration-300">
              <div className="w-16 h-16 mx-auto rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                <ShieldCheck className="w-8 h-8" />
              </div>

              <div className="space-y-2">
                <h3 className="text-2xl font-bold text-white">{t.visionTest.resultTitle}</h3>
                <p className="text-stone-300 text-sm max-w-lg mx-auto">
                  {t.visionTest.resultCheckupNeeded}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-stone-800/80 border border-stone-700/80 max-w-md mx-auto text-xs text-stone-300 space-y-2 text-left">
                <p className="font-semibold text-teal-400">Personalized Recommendation:</p>
                <ul className="list-disc list-inside space-y-1">
                  <li>Ultrasonic Scaling & Dental Polishing at Caredent Dental Clinic</li>
                  <li>In-office 1-Hour LED Whitening or Aligners consultation</li>
                  <li>Direct evaluation by Senior Dentist Dr. Abel Tesfaye</li>
                </ul>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
                <button
                  onClick={resetTest}
                  className="px-5 py-2.5 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-300 text-xs font-semibold flex items-center gap-2 cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>{t.visionTest.restartBtn}</span>
                </button>

                <button
                  onClick={onOpenAppointment}
                  className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-teal-500 to-emerald-600 hover:from-teal-400 hover:to-emerald-500 text-white font-bold text-sm shadow-xl shadow-teal-500/20 flex items-center gap-2 cursor-pointer"
                >
                  <Calendar className="w-4 h-4" />
                  <span>{t.visionTest.consultDoctorBtn}</span>
                </button>
              </div>
            </div>
          )}

        </div>
      </div>
    </section>
  );
};

export default VisionTest;
