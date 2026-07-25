import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowRight, Loader2, ShieldCheck, Calendar, Phone } from 'lucide-react';
import { api } from '@/lib/supabase';
import { useToast } from '@/hooks/use-toast';
import { useBodyScrollLock } from '@/hooks/useBodyScrollLock';

export interface ApplicationModalProps {
  isOpen: boolean;
  onClose: () => void;
  vehicleType: 'motosiklet' | 'bisiklet';
}

interface ApplicationFormData {
  fullName: string;
  phone: string;
  city: string;
  motorInfo: string;
  licenseInfo: string;
  experience: string;
  hasCompany: string;
  notes: string;
}

const initialFormData: ApplicationFormData = {
  fullName: '',
  phone: '',
  city: '',
  motorInfo: '',
  licenseInfo: '',
  experience: '',
  hasCompany: 'Evet',
  notes: ''
};

export function ApplicationModal({ isOpen, onClose, vehicleType }: ApplicationModalProps) {
  const [formData, setFormData] = useState<ApplicationFormData>(initialFormData);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const { toast } = useToast();

  useBodyScrollLock(isOpen);

  useEffect(() => {
    if (isOpen) {
      setFormData(initialFormData);
      setIsSuccess(false);
    }
  }, [isOpen, vehicleType]);

  if (!isOpen) return null;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await api.createAssistantApplication({
        full_name: formData.fullName,
        phone: formData.phone,
        city: formData.city,
        motor_info: formData.motorInfo,
        license_info: vehicleType === 'motosiklet' ? formData.licenseInfo : '',
        experience: formData.experience,
        has_company: formData.hasCompany,
        notes: formData.notes,
        vehicle_type: vehicleType
      });

      toast({
        title: "Başvuru Alındı",
        description: `${vehicleType === 'bisiklet' ? 'Bisikletli' : 'Motosikletli'} asistan başvurunuz başarıyla kaydedilmiştir.`,
      });

      setIsSuccess(true);
    } catch (err) {
      console.error("Error submitting application:", err);
      toast({
        title: "Hata",
        description: "Başvuru kaydedilirken bir hata oluştu. Lütfen tekrar deneyin.",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const title = vehicleType === 'bisiklet' 
    ? 'Bisikletli Asistan Başvurusu' 
    : 'Motosikletli Asistan Başvurusu';

  const vehicleInputLabel = vehicleType === 'bisiklet' 
    ? 'Bisiklet Marka / Model / Tipi' 
    : 'Motosiklet Marka / Model';

  const vehicleInputPlaceholder = vehicleType === 'bisiklet' 
    ? 'Örn: Trek FX 3 / Şehir Bisikleti' 
    : 'Örn: Honda Forza 250';

  return createPortal(
    <AnimatePresence>
      <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-6 overflow-y-auto overscroll-contain">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/80 backdrop-blur-md z-[9999] touch-none"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="bg-[#111113] border border-white/10 rounded-[2rem] w-full max-w-2xl overflow-hidden shadow-2xl relative z-[10000] my-8 max-h-[90vh] flex flex-col"
        >
          {/* Top Primary Glow Accent */}
          <div className="h-1 bg-gradient-to-r from-transparent via-[#F97316] to-transparent w-full shrink-0" />

          {/* Modal Header */}
          <div className="p-6 border-b border-white/10 flex justify-between items-center bg-white/[0.02] shrink-0">
            <div className="flex items-center gap-3">
              <span className="text-2xl">{vehicleType === 'bisiklet' ? '🚲' : '🛵'}</span>
              <div className="flex flex-col text-left">
                <h2 className="text-xl font-bold text-white">{title}</h2>
                <span className="text-xs text-muted-foreground">UĞRA. Saha Asistanlığı Ailesine Katılın</span>
              </div>
            </div>
            <button
              onClick={onClose}
              type="button"
              className="p-2 rounded-full hover:bg-white/10 text-muted-foreground hover:text-white transition-colors cursor-pointer border-0 bg-transparent"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Modal Body */}
          <div className="p-6 overflow-y-auto flex-grow text-left">
            {!isSuccess ? (
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Personal Details */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-muted-foreground uppercase tracking-widest block mb-2">
                      Ad Soyad
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      required
                      value={formData.fullName}
                      onChange={handleInputChange}
                      placeholder="Adınız Soyadınız"
                      className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:ring-1 focus:ring-[#F97316] focus:border-[#F97316] transition-all"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-muted-foreground uppercase tracking-widest block mb-2">
                      Telefon Numarası
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="05xx xxx xx xx"
                      className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:ring-1 focus:ring-[#F97316] focus:border-[#F97316] transition-all"
                    />
                  </div>
                </div>

                {/* City & Vehicle Info */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-muted-foreground uppercase tracking-widest block mb-2">
                      Şehir
                    </label>
                    <input
                      type="text"
                      name="city"
                      required
                      value={formData.city}
                      onChange={handleInputChange}
                      placeholder="Örn: İstanbul"
                      className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:ring-1 focus:ring-[#F97316] focus:border-[#F97316] transition-all"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-muted-foreground uppercase tracking-widest block mb-2">
                      {vehicleInputLabel}
                    </label>
                    <input
                      type="text"
                      name="motorInfo"
                      required
                      value={formData.motorInfo}
                      onChange={handleInputChange}
                      placeholder={vehicleInputPlaceholder}
                      className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:ring-1 focus:ring-[#F97316] focus:border-[#F97316] transition-all"
                    />
                  </div>
                </div>

                {/* License & Experience: Conditionally render License field only for motosiklet */}
                <div className={`grid grid-cols-1 ${vehicleType === 'motosiklet' ? 'sm:grid-cols-2' : 'sm:grid-cols-1'} gap-4`}>
                  {vehicleType === 'motosiklet' && (
                    <div>
                      <label className="text-xs font-bold text-muted-foreground uppercase tracking-widest block mb-2">
                        Ehliyet Sınıfı
                      </label>
                      <input
                        type="text"
                        name="licenseInfo"
                        required={vehicleType === 'motosiklet'}
                        value={formData.licenseInfo}
                        onChange={handleInputChange}
                        placeholder="Örn: A, A2, A1"
                        className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:ring-1 focus:ring-[#F97316] focus:border-[#F97316] transition-all"
                      />
                    </div>
                  )}

                  <div>
                    <label className="text-xs font-bold text-muted-foreground uppercase tracking-widest block mb-2">
                      Teslimat / Saha Deneyimi
                    </label>
                    <input
                      type="text"
                      name="experience"
                      required
                      value={formData.experience}
                      onChange={handleInputChange}
                      placeholder="Örn: 1 Yıl Paket Servis veya Deneyimsiz"
                      className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:ring-1 focus:ring-[#F97316] focus:border-[#F97316] transition-all"
                    />
                  </div>
                </div>

                {/* Sole Proprietorship Option */}
                <div>
                  <label className="text-xs font-bold text-muted-foreground uppercase tracking-widest block mb-2">
                    Faturalı Çalışabileceğiniz Şahıs Şirketiniz Var mı?
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setFormData(prev => ({ ...prev, hasCompany: 'Evet' }))}
                      className={`py-3 px-4 rounded-xl text-xs sm:text-sm font-semibold border transition-all cursor-pointer ${
                        formData.hasCompany === 'Evet'
                          ? 'bg-[#F97316]/20 border-[#F97316] text-[#F97316] shadow-[0_0_15px_rgba(249,115,22,0.15)]'
                          : 'bg-white/[0.03] border-white/10 text-muted-foreground hover:bg-white/5 hover:text-foreground'
                      }`}
                    >
                      Evet, Var
                    </button>
                    <button
                      type="button"
                      onClick={() => setFormData(prev => ({ ...prev, hasCompany: 'Hayır' }))}
                      className={`py-3 px-4 rounded-xl text-xs sm:text-sm font-semibold border transition-all cursor-pointer ${
                        formData.hasCompany === 'Hayır'
                          ? 'bg-[#F97316]/20 border-[#F97316] text-[#F97316] shadow-[0_0_15px_rgba(249,115,22,0.15)]'
                          : 'bg-white/[0.03] border-white/10 text-muted-foreground hover:bg-white/5 hover:text-foreground'
                      }`}
                    >
                      Hayır, Yok
                    </button>
                  </div>
                </div>

                {/* Notes */}
                <div>
                  <label className="text-xs font-bold text-muted-foreground uppercase tracking-widest block mb-2">
                    Ek Not / Açıklama
                  </label>
                  <textarea
                    name="notes"
                    value={formData.notes}
                    onChange={handleInputChange}
                    placeholder="Varsa eklemek istediğiniz bilgiler veya sorularınız..."
                    rows={3}
                    className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:ring-1 focus:ring-[#F97316] focus:border-[#F97316] transition-all resize-none"
                  />
                </div>

                {/* Footer Badges */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1 text-[11px] text-muted-foreground">
                  <div className="flex items-center gap-2 bg-white/[0.01] border border-white/5 p-2.5 rounded-xl">
                    <ShieldCheck className="w-4 h-4 text-[#F97316] shrink-0" />
                    <span>Güvenli Başvuru</span>
                  </div>
                  <div className="flex items-center gap-2 bg-white/[0.01] border border-white/5 p-2.5 rounded-xl">
                    <Calendar className="w-4 h-4 text-[#F97316] shrink-0" />
                    <span>Esnek Çalışma</span>
                  </div>
                  <div className="flex items-center gap-2 bg-white/[0.01] border border-white/5 p-2.5 rounded-xl">
                    <Phone className="w-4 h-4 text-[#F97316] shrink-0" />
                    <span>Hızlı Geri Dönüş</span>
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full mt-3 bg-[#F97316] hover:bg-[#E0640D] text-white font-bold py-3.5 rounded-xl transition-all active:scale-[0.98] cursor-pointer text-sm flex items-center justify-center gap-2 disabled:opacity-70 disabled:pointer-events-none shadow-md shadow-[#F97316]/10 border-0"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Kaydediliyor...
                    </>
                  ) : (
                    <>
                      Başvuruyu Gönder
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            ) : (
              <div className="py-8 flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-full bg-[#F97316]/10 border border-[#F97316]/30 flex items-center justify-center mb-4 text-3xl">
                  {vehicleType === 'bisiklet' ? '🚲' : '🛵'}
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Başvurunuz Başarıyla Alındı!</h3>
                <p className="text-sm text-muted-foreground max-w-md mb-6 leading-relaxed">
                  {title} talebiniz sistemimize kaydedildi. Ekibimiz en kısa sürede sizinle iletişime geçecektir.
                </p>
                <button
                  type="button"
                  onClick={onClose}
                  className="bg-[#F97316] hover:bg-[#E0640D] text-white font-bold px-8 py-3 rounded-xl transition-all cursor-pointer text-sm border-0"
                >
                  Tamam
                </button>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>,
    document.body
  );
}
