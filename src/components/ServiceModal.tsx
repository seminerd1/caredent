import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { 
  X, 
  CheckCircle2, 
  AlertCircle, 
  Calendar, 
  ArrowRight,
  Sparkles,
  Smile,
  Baby,
  ShieldAlert,
  Activity
} from 'lucide-react';

interface ServiceItem {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  symptoms: string[];
  treatments: string[];
  iconName: string;
}

interface ServiceModalProps {
  service: ServiceItem | null;
  onClose: () => void;
  onBookService: (serviceId: string) => void;
}

export const ServiceModal: React.FC<ServiceModalProps> = ({
  service,
  onClose,
  onBookService,
}) => {
  const { t } = useLanguage();

  if (!service) return null;

  const renderIcon = (name: string) => {
    switch (name) {
      case 'Sparkles': return <Sparkles className="w-7 h-7 text-teal-400" />;
      case 'Smile': return <Smile className="w-7 h-7 text-emerald-400" />;
      case 'Baby': return <Baby className="w-7 h-7 text-amber-400" />;
      case 'ShieldAlert': return <ShieldAlert className="w-7 h-7 text-rose-400" />;
      case 'Activity': return <Activity className="w-7 h-7 text-indigo-400" />;
      default: return <Sparkles className="w-7 h-7 text-teal-400" />;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-stone-950/80 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-2xl bg-stone-900 border border-stone-700/80 rounded-3xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="p-6 bg-stone-800/80 border-b border-stone-700/80 flex items-start justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-2xl bg-stone-900 border border-stone-700 shadow-inner">
              {renderIcon(service.iconName)}
            </div>
            <div>
              <span className="text-xs font-semibold text-teal-400 uppercase tracking-wider">Dental Care Specialty</span>
              <h3 className="text-xl sm:text-2xl font-bold text-white mt-0.5">{service.title}</h3>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full bg-stone-800 hover:bg-stone-700 text-stone-400 hover:text-white transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6 text-stone-300 text-sm sm:text-base leading-relaxed">
          <div>
            <h4 className="text-xs font-bold text-stone-400 uppercase tracking-wider mb-2">Overview & Clinical Scope</h4>
            <p className="bg-stone-800/50 p-4 rounded-2xl border border-stone-700/60 text-stone-200">
              {service.fullDesc}
            </p>
          </div>

          {/* Key Symptoms Identified */}
          {service.symptoms && service.symptoms.length > 0 && (
            <div>
              <h4 className="text-xs font-bold text-amber-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-amber-400" />
                Common Symptoms & Reasons to Seek Care
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {service.symptoms.map((symptom, idx) => (
                  <div key={idx} className="flex items-center gap-2.5 p-2.5 rounded-xl bg-stone-800/40 border border-stone-700/40 text-xs sm:text-sm text-stone-200">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0" />
                    <span>{symptom}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Clinical Procedure / Treatments */}
          {service.treatments && service.treatments.length > 0 && (
            <div>
              <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                Treatment Protocol & Advanced Solutions
              </h4>
              <div className="space-y-2">
                {service.treatments.map((treatment, idx) => (
                  <div key={idx} className="flex items-center gap-3 p-3 rounded-xl bg-emerald-950/20 border border-emerald-800/40 text-emerald-200 text-xs sm:text-sm font-medium">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>{treatment}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer Actions */}
        <div className="p-6 bg-stone-800/80 border-t border-stone-700/80 flex flex-wrap items-center justify-between gap-4">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-300 font-medium text-sm transition-colors cursor-pointer"
          >
            {t.services.closeModal}
          </button>

          <button
            onClick={() => {
              onBookService(service.id);
              onClose();
            }}
            className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-teal-500 to-emerald-600 hover:from-teal-400 hover:to-emerald-500 text-white font-semibold text-sm shadow-md shadow-teal-500/20 flex items-center gap-2 cursor-pointer"
          >
            <Calendar className="w-4 h-4" />
            <span>{t.services.bookThisService}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ServiceModal;
