import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, Loader2, Phone, Calendar, ShieldCheck } from 'lucide-react';
import { Link } from 'wouter';
import { api } from '@/lib/supabase';
import { useToast } from '@/hooks/use-toast';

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

export function AsistanPage() {
  const [vehicleType, setVehicleType] = useState<'motosiklet' | 'bisiklet'>('motosiklet');
  const [stage, setStage] = useState<'form' | 'success'>('form');
  const [formData, setFormData] = useState<ApplicationFormData>(initialFormData);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const typeParam = params.get('type');
    if (typeParam === 'bisiklet') {
      setVehicleType('bisiklet');
    } else if (typeParam === 'motosiklet') {
      setVehicleType('motosiklet');
    }
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Save application to Supabase / Virtual database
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

      // Show toast
      toast({
        title: "Başvuru Alındı",
        description: `${vehicleType === 'bisiklet' ? 'Bisikletli' : 'Motosikletli'} asistan başvurunuz başarıyla kaydedilmiştir.`,
      });

      // Move to success stage
      setStage('success');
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

  return (
    <div className="min-h-screen bg-[#0A0A0B] text-foreground relative overflow-hidden flex flex-col justify-between">
      {/* Ambient background glows */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-[#F97316]/5 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-[#F97316]/3 blur-[180px] rounded-full pointer-events-none" />

      {/* Header */}
      <header className="border-b border-white/5 bg-[#0A0A0B]/60 backdrop-blur-md sticky top-0 z-30 py-4">
        <div className="container mx-auto px-5 sm:px-6 md:px-12 flex justify-between items-center">
          <Link href="/" className="group flex items-center gap-3 cursor-pointer">
            <img 
              src="/favicon.svg" 
              alt="UĞRA Logo" 
              className="w-10 h-10 object-contain" 
              referrerPolicy="no-referrer"
            />
            <div className="flex flex-col items-start gap-0.5">
              <span className="text-xl font-bold tracking-wider text-foreground group-hover:text-primary transition-colors">
                UĞRA<span className="text-[#F97316]">.</span>
              </span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground font-medium">
                Zaman Asistanlığı
              </span>
            </div>
          </Link>

          <Link href="/">
            <button className="text-xs text-muted-foreground hover:text-foreground cursor-pointer flex items-center gap-1.5 bg-white/[0.03] border border-white/5 px-4 py-2 rounded-full transition-colors font-medium">
              <ArrowLeft className="w-3.5 h-3.5" />
              Ana Sayfaya Dön
            </button>
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-5 sm:px-6 md:px-12 py-12 md:py-20 flex-grow flex items-center justify-center relative z-10">
        <div className="w-full max-w-3xl">
          <AnimatePresence mode="wait">
            {stage === 'form' ? (
              <motion.div
                key="application-form"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="bg-[#111113] border border-white/5 rounded-[2rem] p-6 md:p-10 shadow-[0_24px_50px_rgba(0,0,0,0.5)] relative overflow-hidden"
              >
                {/* Subtle top primary accent line */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#F97316]/50 to-transparent" />

                {/* Vehicle Switcher Tabs */}
                <div className="flex items-center justify-center mb-8">
                  <div className="bg-white/[0.03] p-1.5 rounded-2xl border border-white/5 flex gap-2">
                    <button
                      type="button"
                      onClick={() => setVehicleType('motosiklet')}
                      className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-2 ${
                        vehicleType === 'motosiklet'
                          ? 'bg-[#F97316] text-white shadow-md shadow-[#F97316]/20'
                          : 'text-muted-foreground hover:text-white'
                      }`}
                    >
                      <span>🛵</span>
                      Motosiklet
                    </button>
                    <button
                      type="button"
                      onClick={() => setVehicleType('bisiklet')}
                      className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-2 ${
                        vehicleType === 'bisiklet'
                          ? 'bg-[#F97316] text-white shadow-md shadow-[#F97316]/20'
                          : 'text-muted-foreground hover:text-white'
                      }`}
                    >
                      <span>🚲</span>
                      Bisiklet
                    </button>
                  </div>
                </div>

                <div className="mb-10 text-center md:text-left">
                  <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white mt-1">
                    {title}
                  </h1>
                  <p className="text-sm text-muted-foreground mt-3 leading-relaxed max-w-xl">
                    {vehicleType === 'bisiklet' 
                      ? 'Bisikletinizle ekibimize katılın, şehir içi çevre dostu teslimatlar yaparak esnek saatlerle kazanç elde edin.' 
                      : 'Motosikletinizle ekibimize katılın, esnek saatlerle yüksek kazanç elde edin. Başvuru formunu doldurarak ilk adımı atın.'}
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Grid 1: Personal Details */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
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
                        className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3.5 text-sm text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:ring-1 focus:ring-[#F97316] focus:border-[#F97316] transition-all"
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
                        className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3.5 text-sm text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:ring-1 focus:ring-[#F97316] focus:border-[#F97316] transition-all"
                      />
                    </div>
                  </div>

                  {/* Grid 2: City & Vehicle Info */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className="text-xs font-bold text-muted-foreground uppercase tracking-widest block mb-2">
                        Hangi Şehirde Çalışmak İstiyorsunuz?
                      </label>
                      <input
                        type="text"
                        name="city"
                        required
                        value={formData.city}
                        onChange={handleInputChange}
                        placeholder="Örn: İstanbul"
                        className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3.5 text-sm text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:ring-1 focus:ring-[#F97316] focus:border-[#F97316] transition-all"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-muted-foreground uppercase tracking-widest block mb-2">
                        {vehicleType === 'bisiklet' ? 'Bisiklet Marka / Model / Tipi' : 'Motosiklet Marka / Model'}
                      </label>
                      <input
                        type="text"
                        name="motorInfo"
                        required
                        value={formData.motorInfo}
                        onChange={handleInputChange}
                        placeholder={vehicleType === 'bisiklet' ? 'Örn: Trek FX 3 / Şehir Bisikleti' : 'Örn: Honda Forza 250'}
                        className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3.5 text-sm text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:ring-1 focus:ring-[#F97316] focus:border-[#F97316] transition-all"
                      />
                    </div>
                  </div>

                  {/* Grid 3: License (Only for motosiklet) & Experience */}
                  <div className={`grid grid-cols-1 ${vehicleType === 'motosiklet' ? 'md:grid-cols-2' : 'md:grid-cols-1'} gap-5`}>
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
                          className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3.5 text-sm text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:ring-1 focus:ring-[#F97316] focus:border-[#F97316] transition-all"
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
                        placeholder="Örn: 2 Yıl Paket Servis"
                        className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3.5 text-sm text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:ring-1 focus:ring-[#F97316] focus:border-[#F97316] transition-all"
                      />
                    </div>
                  </div>

                  {/* Sole proprietorship company option */}
                  <div>
                    <label className="text-xs font-bold text-muted-foreground uppercase tracking-widest block mb-2">
                      Faturalı Çalışabileceğiniz Şahıs Şirketiniz Var mı?
                    </label>
                    <div className="grid grid-cols-2 gap-4">
                      <button
                        type="button"
                        onClick={() => setFormData(prev => ({ ...prev, hasCompany: 'Evet' }))}
                        className={`flex items-center justify-center py-3.5 px-4 rounded-xl text-sm font-semibold border transition-all cursor-pointer ${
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
                        className={`flex items-center justify-center py-3.5 px-4 rounded-xl text-sm font-semibold border transition-all cursor-pointer ${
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
                      placeholder="Varsa eklemek istediğiniz ek bilgiler veya sorularınız..."
                      rows={4}
                      className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3.5 text-sm text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:ring-1 focus:ring-[#F97316] focus:border-[#F97316] transition-all resize-none leading-relaxed"
                    />
                  </div>

                  {/* Security / Info badges */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-xs text-muted-foreground">
                    <div className="flex items-center gap-2 bg-white/[0.01] border border-white/5 p-3 rounded-xl">
                      <ShieldCheck className="w-4 h-4 text-primary shrink-0" />
                      <span>Güvenli Başvuru</span>
                    </div>
                    <div className="flex items-center gap-2 bg-white/[0.01] border border-white/5 p-3 rounded-xl">
                      <Calendar className="w-4 h-4 text-primary shrink-0" />
                      <span>Esnek Çalışma Saatleri</span>
                    </div>
                    <div className="flex items-center gap-2 bg-white/[0.01] border border-white/5 p-3 rounded-xl">
                      <Phone className="w-4 h-4 text-primary shrink-0" />
                      <span>7/24 Operasyon Desteği</span>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full mt-4 bg-primary hover:bg-[#E0640D] text-white font-bold py-4 rounded-xl transition-all active:scale-[0.98] cursor-pointer text-sm flex items-center justify-center gap-2 disabled:opacity-70 disabled:pointer-events-none shadow-md shadow-[#F97316]/10"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Başvurunuz Kaydediliyor...
                      </>
                    ) : (
                      <>
                        Başvuruyu Gönder
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              </motion.div>
            ) : (
              <motion.div
                key="success-card"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="bg-[#111113] border border-white/5 rounded-[2rem] p-8 md:p-16 text-center shadow-[0_24px_50px_rgba(0,0,0,0.5)] relative overflow-hidden"
              >
                {/* Spotlight glow */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-64 bg-[#F97316]/5 blur-3xl rounded-full pointer-events-none" />

                <div className="flex flex-col items-center max-w-lg mx-auto">
                  <div className="mb-8 select-none">
                    <span className="text-4xl md:text-[40px] font-extrabold tracking-wider text-white drop-shadow-[0_0_20px_rgba(249,115,22,0.45)]">
                      UĞRA<span className="text-[#F97316]">.</span>
                    </span>
                  </div>

                  <h2 className="text-3xl font-extrabold text-white mb-4">
                    Başvurunuz Başarıyla Alındı!
                  </h2>
                  
                  <p className="text-sm text-muted-foreground leading-relaxed mb-8">
                    UĞRA<span className="text-[#F97316]">.</span> {vehicleType === 'bisiklet' ? 'bisikletli' : 'motosikletli'} asistan adaylığınız sistemimize kaydedildi. Başvurunuz ekibimiz tarafından detaylıca incelenip, kriterlerimizin uyuşması halinde en kısa sürede sizinle iletişime geçilecektir.
                  </p>

                  <div className="w-full bg-white/[0.02] border border-white/5 p-4 rounded-2xl text-xs text-muted-foreground mb-8 flex flex-col gap-2">
                    <div className="flex justify-between border-b border-white/5 pb-2">
                      <span>Aday:</span>
                      <span className="font-semibold text-white">{formData.fullName}</span>
                    </div>
                    <div className="flex justify-between border-b border-white/5 pb-2">
                      <span>Başvuru Tipi:</span>
                      <span className="font-semibold text-white">{vehicleType === 'bisiklet' ? 'Bisikletli Asistan' : 'Motosikletli Asistan'}</span>
                    </div>
                    <div className="flex justify-between border-b border-white/5 pb-2">
                      <span>Telefon:</span>
                      <span className="font-semibold text-white">{formData.phone}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Durum:</span>
                      <span className="font-semibold text-[#F97316]">İnceleme Aşamasında</span>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4 w-full justify-center">
                    <Link href="/">
                      <button className="w-full sm:w-auto min-w-[180px] bg-primary hover:bg-[#E0640D] text-white font-bold px-8 py-4 rounded-xl transition-all active:scale-[0.98] cursor-pointer text-sm shadow-md shadow-[#F97316]/10">
                        Ana Sayfaya Dön
                      </button>
                    </Link>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/5 py-6 bg-[#0A0A0B]/80 text-xs text-muted-foreground/60 text-center relative z-10">
        <div className="container mx-auto px-5">
          © 2026 UĞRA<span className="text-[#F97316]">.</span> Teknolojileri A.Ş. Tüm hakları saklıdır.
        </div>
      </footer>
    </div>
  );
}

