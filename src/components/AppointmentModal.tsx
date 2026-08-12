import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { 
  X, 
  Calendar, 
  Clock, 
  User, 
  Phone, 
  Mail, 
  Sparkles, 
  Stethoscope, 
  CheckCircle2, 
  AlertCircle
} from 'lucide-react';

interface AppointmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialServiceId?: string;
  initialDoctorId?: string;
}

export const AppointmentModal: React.FC<AppointmentModalProps> = ({
  isOpen,
  onClose,
  initialServiceId = '',
  initialDoctorId = '',
}) => {
  const { lang, t } = useLanguage();

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredTime, setPreferredTime] = useState('09:00 AM');
  const [selectedService, setSelectedService] = useState(initialServiceId);
  const [selectedDoctor, setSelectedDoctor] = useState(initialDoctorId);
  const [notes, setNotes] = useState('');
  
  const [submitting, setSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [refNumber, setRefNumber] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (initialServiceId) setSelectedService(initialServiceId);
    if (initialDoctorId) setSelectedDoctor(initialDoctorId);
  }, [initialServiceId, initialDoctorId]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!fullName.trim() || !phone.trim() || !preferredDate) {
      setErrorMsg(lang === 'en' ? 'Please fill in your name, phone number, and preferred date.' : 'እባክዎን ስምዎን፣ ስልክ ቁጥርዎን እና ቀኑን ይሙሉ::');
      return;
    }

    setSubmitting(true);

    setTimeout(() => {
      setSubmitting(false);
      const generatedRef = 'CD-' + Math.floor(100000 + Math.random() * 900000);
      setRefNumber(generatedRef);
      setIsSuccess(true);
    }, 1000);
  };

  const handleResetAndClose = () => {
    setIsSuccess(false);
    setFullName('');
    setPhone('');
    setEmail('');
    setPreferredDate('');
    setNotes('');
    setErrorMsg('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-stone-950/85 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-xl bg-stone-900 border border-stone-700/80 rounded-3xl shadow-2xl overflow-hidden max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="p-6 bg-stone-800/80 border-b border-stone-700/80 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-500 to-emerald-600 flex items-center justify-center text-white shadow-md">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg sm:text-xl font-bold text-white">{t.contact.formTitle}</h3>
              <p className="text-xs text-teal-400 font-medium">Caredent Speciality Dental Clinic</p>
            </div>
          </div>

          <button
            onClick={handleResetAndClose}
            className="p-2 rounded-full bg-stone-800 hover:bg-stone-700 text-stone-400 hover:text-white transition-colors cursor-pointer"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto">
          {isSuccess ? (
            <div className="text-center space-y-6 py-4 animate-in zoom-in-95 duration-200">
              <div className="w-16 h-16 mx-auto rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div className="space-y-2">
                <span className="px-3 py-1 rounded-full bg-emerald-950 text-emerald-300 border border-emerald-800/80 text-xs font-bold font-mono">
                  CONFIRMATION CODE: {refNumber}
                </span>
                <h4 className="text-xl sm:text-2xl font-bold text-white">
                  {lang === 'en' ? 'Dental Appointment Requested!' : 'የጥርስ ሕክምና የቀጠሮ ጥያቄዎ በትክክል ደርሶናል!'}
                </h4>
                <p className="text-stone-300 text-sm max-w-md mx-auto leading-relaxed">
                  {t.contact.successMessage}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-stone-800/60 border border-stone-700 text-xs text-stone-300 space-y-1 max-w-sm mx-auto text-left">
                <p><strong className="text-white">{t.contact.fullName}:</strong> {fullName}</p>
                <p><strong className="text-white">{t.contact.phone}:</strong> {phone}</p>
                <p><strong className="text-white">{t.contact.preferredDate}:</strong> {preferredDate} ({preferredTime})</p>
              </div>

              <button
                onClick={handleResetAndClose}
                className="px-8 py-3 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-semibold text-sm cursor-pointer"
              >
                {lang === 'en' ? 'Done & Return' : 'ተመለስ'}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 text-left">
              
              {errorMsg && (
                <div className="p-3 rounded-xl bg-rose-950/80 border border-rose-800 text-rose-200 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {/* Full Name */}
              <div>
                <label className="block text-xs font-semibold text-stone-300 mb-1.5 flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-teal-400" />
                  <span>{t.contact.fullName} *</span>
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder={lang === 'en' ? 'e.g. Abebe Kebede' : 'ምሳሌ፡ አበበ ከበደ'}
                  className="w-full px-4 py-2.5 rounded-xl bg-stone-800 border border-stone-700 text-white text-sm focus:outline-none focus:border-teal-500 transition-colors"
                />
              </div>

              {/* Phone & Email Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-stone-300 mb-1.5 flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-teal-400" />
                    <span>{t.contact.phone} *</span>
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="091 058 5806"
                    className="w-full px-4 py-2.5 rounded-xl bg-stone-800 border border-stone-700 text-white text-sm focus:outline-none focus:border-teal-500 transition-colors font-mono"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-300 mb-1.5 flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-teal-400" />
                    <span>{t.contact.email}</span>
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full px-4 py-2.5 rounded-xl bg-stone-800 border border-stone-700 text-white text-sm focus:outline-none focus:border-teal-500 transition-colors"
                  />
                </div>
              </div>

              {/* Service & Doctor Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-stone-300 mb-1.5 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-teal-400" />
                    <span>{t.contact.selectService}</span>
                  </label>
                  <select
                    value={selectedService}
                    onChange={(e) => setSelectedService(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-stone-800 border border-stone-700 text-white text-sm focus:outline-none focus:border-teal-500 transition-colors"
                  >
                    <option value="">{lang === 'en' ? '-- Select Dental Service --' : '-- የጥርስ አገልግሎት ይምረጡ --'}</option>
                    {t.services.items.map((serv) => (
                      <option key={serv.id} value={serv.id}>
                        {serv.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-300 mb-1.5 flex items-center gap-1.5">
                    <Stethoscope className="w-3.5 h-3.5 text-teal-400" />
                    <span>{t.contact.selectDoctor}</span>
                  </label>
                  <select
                    value={selectedDoctor}
                    onChange={(e) => setSelectedDoctor(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-stone-800 border border-stone-700 text-white text-sm focus:outline-none focus:border-teal-500 transition-colors"
                  >
                    <option value="">{lang === 'en' ? '-- Any Available Dentist --' : '-- ማንኛውም ክፍት የጥርስ ሀኪም --'}</option>
                    {t.doctors.items.map((doc) => (
                      <option key={doc.id} value={doc.id}>
                        {doc.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Date & Time Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-stone-300 mb-1.5 flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-teal-400" />
                    <span>{t.contact.preferredDate} *</span>
                  </label>
                  <input
                    type="date"
                    required
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-stone-800 border border-stone-700 text-white text-sm focus:outline-none focus:border-teal-500 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-300 mb-1.5 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-teal-400" />
                    <span>{t.contact.preferredTime}</span>
                  </label>
                  <select
                    value={preferredTime}
                    onChange={(e) => setPreferredTime(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-stone-800 border border-stone-700 text-white text-sm focus:outline-none focus:border-teal-500 transition-colors"
                  >
                    <option value="09:00 AM">09:00 AM (ጠዋት 3:00)</option>
                    <option value="11:00 AM">11:00 AM (ጠዋት 5:00)</option>
                    <option value="02:00 PM">02:00 PM (ከሰዓት 8:00)</option>
                    <option value="04:00 PM">04:00 PM (ከሰዓት 10:00)</option>
                  </select>
                </div>
              </div>

              {/* Notes */}
              <div>
                <label className="block text-xs font-semibold text-stone-300 mb-1.5">
                  {t.contact.notes}
                </label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={lang === 'en' ? 'Describe symptoms (e.g. toothache, sensitivity, whitening request...)' : 'የሚሰማዎትን የጥርስ ምልክት ይግለጹ...'}
                  className="w-full px-4 py-2.5 rounded-xl bg-stone-800 border border-stone-700 text-white text-sm focus:outline-none focus:border-teal-500 transition-colors"
                />
              </div>

              {/* Submit Action */}
              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-teal-500 to-emerald-600 hover:from-teal-400 hover:to-emerald-500 text-white font-semibold text-base shadow-lg shadow-teal-500/20 transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                {submitting ? (
                  <span>{t.contact.submittingBtn}</span>
                ) : (
                  <>
                    <Calendar className="w-5 h-5" />
                    <span>{t.contact.submitBtn}</span>
                  </>
                )}
              </button>

            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default AppointmentModal;
