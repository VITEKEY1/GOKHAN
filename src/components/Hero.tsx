import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDownCircle, MapPin } from 'lucide-react';

const messages = [
  "Beklemeye vaktin yoksa hemen UĞRA'yalım.",
  "Listendeki o adrese geçerken UĞRA'yalım.",
  "Zamanla yarışıyorsan hemen UĞRA'yalım.",
  "İster hemen, ister geçerken UĞRA'yalım."
];

function SlidingText() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % messages.length);
    }, 3400);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative w-full h-10 sm:h-9 flex items-center justify-center overflow-hidden">
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          className="absolute inset-x-0 mx-auto text-center text-foreground font-semibold text-[12px] min-[360px]:text-[13px] min-[400px]:text-sm sm:text-base leading-snug line-clamp-2 px-1 break-words flex items-center justify-center h-full"
        >
          {messages[index]}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function ServiceAreaPill() {
  return (
    <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full glass-panel text-xs sm:text-sm font-medium border-white/5 shadow-lg h-9">
      <span className="text-foreground/90 font-medium">
        Adapazarı &bull; Serdivan &bull; Erenler
      </span>
    </div>
  );
}

export function Hero() {
  const [isCoffeeOpen, setIsCoffeeOpen] = useState<boolean>(() => {
    try {
      const now = new Date();
      const trTimeString = now.toLocaleString("en-US", { timeZone: "Europe/Istanbul" });
      const trDate = new Date(trTimeString);
      const hours = trDate.getHours();
      return hours >= 8 && hours < 23;
    } catch {
      const hours = new Date().getHours();
      return hours >= 8 && hours < 23;
    }
  });

  const [isStoreOpen, setIsStoreOpen] = useState<boolean>(() => {
    try {
      const now = new Date();
      const trTimeString = now.toLocaleString("en-US", { timeZone: "Europe/Istanbul" });
      const trDate = new Date(trTimeString);
      const hours = trDate.getHours();
      return hours >= 10 && hours < 22;
    } catch {
      const hours = new Date().getHours();
      return hours >= 10 && hours < 22;
    }
  });

  const [isPharmacyOpen, setIsPharmacyOpen] = useState<boolean>(() => {
    try {
      const now = new Date();
      const trTimeString = now.toLocaleString("en-US", { timeZone: "Europe/Istanbul" });
      const trDate = new Date(trTimeString);
      const hours = trDate.getHours();
      const mins = trDate.getMinutes();
      const timeInMins = hours * 60 + mins;
      return timeInMins >= (8 * 60 + 30) && timeInMins < (19 * 60);
    } catch {
      const now = new Date();
      const timeInMins = now.getHours() * 60 + now.getMinutes();
      return timeInMins >= (8 * 60 + 30) && timeInMins < (19 * 60);
    }
  });

  const [isPetshopOpen, setIsPetshopOpen] = useState<boolean>(() => {
    try {
      const now = new Date();
      const trTimeString = now.toLocaleString("en-US", { timeZone: "Europe/Istanbul" });
      const trDate = new Date(trTimeString);
      const hours = trDate.getHours();
      return hours >= 9 && hours < 20;
    } catch {
      const hours = new Date().getHours();
      return hours >= 9 && hours < 20;
    }
  });

  const [isFloristOpen, setIsFloristOpen] = useState<boolean>(() => {
    try {
      const now = new Date();
      const trTimeString = now.toLocaleString("en-US", { timeZone: "Europe/Istanbul" });
      const trDate = new Date(trTimeString);
      const hours = trDate.getHours();
      return hours >= 8 && hours < 20;
    } catch {
      const hours = new Date().getHours();
      return hours >= 8 && hours < 20;
    }
  });

  const [isMarketOpen, setIsMarketOpen] = useState<boolean>(() => {
    try {
      const now = new Date();
      const trTimeString = now.toLocaleString("en-US", { timeZone: "Europe/Istanbul" });
      const trDate = new Date(trTimeString);
      const hours = trDate.getHours();
      return hours >= 8 && hours < 22;
    } catch {
      const hours = new Date().getHours();
      return hours >= 8 && hours < 22;
    }
  });

  const [isTechOpen, setIsTechOpen] = useState<boolean>(() => {
    try {
      const now = new Date();
      const trTimeString = now.toLocaleString("en-US", { timeZone: "Europe/Istanbul" });
      const trDate = new Date(trTimeString);
      const hours = trDate.getHours();
      return hours >= 9 && hours < 19;
    } catch {
      const hours = new Date().getHours();
      return hours >= 9 && hours < 19;
    }
  });

  const [isBarberOpen, setIsBarberOpen] = useState<boolean>(() => {
    try {
      const now = new Date();
      const trTimeString = now.toLocaleString("en-US", { timeZone: "Europe/Istanbul" });
      const trDate = new Date(trTimeString);
      const hours = trDate.getHours();
      return hours >= 9 && hours < 21;
    } catch {
      const hours = new Date().getHours();
      return hours >= 9 && hours < 21;
    }
  });

  useEffect(() => {
    const checkOpenStatus = () => {
      try {
        const now = new Date();
        const trTimeString = now.toLocaleString("en-US", { timeZone: "Europe/Istanbul" });
        const trDate = new Date(trTimeString);
        const hours = trDate.getHours();
        const mins = trDate.getMinutes();
        const timeInMins = hours * 60 + mins;

        setIsCoffeeOpen(hours >= 8 && hours < 23);
        setIsStoreOpen(hours >= 10 && hours < 22);
        setIsPharmacyOpen(timeInMins >= (8 * 60 + 30) && timeInMins < (19 * 60));
        setIsPetshopOpen(hours >= 9 && hours < 20);
        setIsFloristOpen(hours >= 8 && hours < 20);
        setIsMarketOpen(hours >= 8 && hours < 22);
        setIsTechOpen(hours >= 9 && hours < 19);
        setIsBarberOpen(hours >= 9 && hours < 21);
      } catch {
        const now = new Date();
        const hours = now.getHours();
        const timeInMins = hours * 60 + now.getMinutes();

        setIsCoffeeOpen(hours >= 8 && hours < 23);
        setIsStoreOpen(hours >= 10 && hours < 22);
        setIsPharmacyOpen(timeInMins >= (8 * 60 + 30) && timeInMins < (19 * 60));
        setIsPetshopOpen(hours >= 9 && hours < 20);
        setIsFloristOpen(hours >= 8 && hours < 20);
        setIsMarketOpen(hours >= 8 && hours < 22);
        setIsTechOpen(hours >= 9 && hours < 19);
        setIsBarberOpen(hours >= 9 && hours < 21);
      }
    };

    checkOpenStatus();
    const interval = setInterval(checkOpenStatus, 30000);
    return () => clearInterval(interval);
  }, []);

  const scrollToServices = () => {
    const servicesElement = document.getElementById('services');
    if (servicesElement) {
      servicesElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="min-h-[100dvh] pt-32 pb-16 flex flex-col justify-center relative overflow-hidden">
      {/* Background ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="container mx-auto px-6 md:px-12 z-10 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Side: Typography & Input */}
          <div className="lg:col-span-5 xl:col-span-5 flex flex-col items-center lg:items-start text-center lg:text-left">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-bold tracking-tighter text-foreground mb-6"
            >
              UĞRA<span className="text-[#F97316]">.</span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="text-lg sm:text-xl md:text-2xl text-muted-foreground font-light max-w-xl mb-8 sm:mb-12"
            >
              Gitmeye vakit bulamadığın her yere senin için <span className="text-foreground font-medium">UĞRA'yalım.</span>
            </motion.p>
   
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="w-full max-w-md sm:max-w-lg mx-auto lg:mx-0 flex flex-col items-center lg:items-start"
            >
              {/* Fake Input */}
              <div className="w-full glass-panel rounded-2xl px-3.5 py-2.5 sm:px-4 sm:py-3.5 flex items-center gap-2.5 sm:gap-3 cursor-default border-white/10 shadow-[0_12px_40px_rgba(0,0,0,0.4)]">
                <div className="flex-1 text-left min-h-[28px] flex items-center overflow-hidden">
                  <SlidingText />
                </div>
                <button
                  type="button"
                  onClick={scrollToServices}
                  aria-label="Hizmetlere kaydır"
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center shrink-0 border border-white/15 hover:border-white/30 transition-all duration-300 cursor-pointer"
                >
                  <motion.div
                    animate={{ color: ["#ffffff", "#9ca3af", "#ffffff"] }}
                    transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
                    className="flex items-center justify-center"
                  >
                    <ArrowDownCircle className="w-5 h-5" />
                  </motion.div>
                </button>
              </div>
   
              <div className="mt-6">
                <ServiceAreaPill />
              </div>
            </motion.div>
          </div>

          {/* Right Side: Seçili Mekânlar Cards */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 xl:col-span-7 flex flex-col items-start w-full"
          >
            {/* Header label */}
            <div className="flex items-center gap-2 mb-3 px-1">
              <span className="w-2 h-2 rounded-full bg-[#F97316] shrink-0" />
              <span className="text-sm font-semibold text-white tracking-wide">Seçili Mekânlar</span>
            </div>

            {/* Cards Grid */}
            <div className="grid grid-cols-2 gap-2.5 sm:gap-4 w-full">
              {/* Venue 1: Arkaplan Coffee */}
              <div className="w-full bg-[#161616]/90 backdrop-blur-xl border border-white/10 rounded-2xl sm:rounded-3xl p-2.5 sm:p-4 shadow-2xl flex flex-col justify-between">
                <div>
                  {/* Image with badges */}
                  <div className="relative w-full h-28 sm:h-48 rounded-xl sm:rounded-2xl overflow-hidden mb-2.5 sm:mb-4">
                    <img 
                      src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=800&auto=format&fit=crop" 
                      alt="Arkaplan Coffee"
                      className="w-full h-full object-cover"
                    />
                    
                    {/* Badge top-left: Açık / Kapalı */}
                    {isCoffeeOpen ? (
                      <div className="absolute top-1.5 left-1.5 sm:top-3 sm:left-3 bg-[#0d2a1f]/90 border border-emerald-500/30 text-emerald-400 text-[10px] sm:text-xs px-2 sm:px-3 py-0.5 sm:py-1 rounded-full font-medium flex items-center gap-1 backdrop-blur-md shadow-sm">
                        <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-emerald-400 animate-pulse" />
                        Açık
                      </div>
                    ) : (
                      <div className="absolute top-1.5 left-1.5 sm:top-3 sm:left-3 bg-[#2a0d0d]/90 border border-rose-500/30 text-rose-400 text-[10px] sm:text-xs px-2 sm:px-3 py-0.5 sm:py-1 rounded-full font-medium flex items-center gap-1 backdrop-blur-md shadow-sm">
                        <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-rose-500" />
                        Kapalı
                      </div>
                    )}
                  </div>

                  {/* Venue details */}
                  <div className="px-0.5 sm:px-1">
                    <div className="text-[10px] sm:text-xs font-medium text-zinc-400 mb-0.5">
                      Kahve
                    </div>
                    <h3 className="text-sm sm:text-xl font-bold text-white tracking-tight mb-0.5 sm:mb-1 truncate">
                      Arkaplan Coffee
                    </h3>

                    <div className="flex items-center gap-1 text-zinc-400 text-[10px] sm:text-xs font-medium mb-1.5 sm:mb-2.5">
                      <MapPin className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#F97316] shrink-0" />
                      <span className="truncate">Adapazarı, Sakarya</span>
                    </div>

                    <p className="text-[10px] sm:text-xs text-zinc-400 font-light mb-2.5 sm:mb-4 line-clamp-2 leading-tight">
                      Latte &bull; Americano &bull; Filtre kahve &bull; Soğuk içecekler
                    </p>
                  </div>
                </div>

                <div className="px-0.5 sm:px-1 pt-1 sm:pt-2">
                  <div className="w-full py-2 sm:py-3 px-1.5 sm:px-3 bg-transparent border border-[#3A3A3A] hover:bg-[#1A1A1A] hover:border-[#F97316] text-white font-extrabold text-[10px] sm:text-sm uppercase tracking-wider rounded-xl sm:rounded-2xl text-center transition-all duration-200 cursor-pointer select-none truncate">
                    YAKINDA UĞRA'DA
                  </div>
                </div>
              </div>

              {/* Venue 2: Bye Bye Store */}
              <div className="w-full bg-[#161616]/90 backdrop-blur-xl border border-white/10 rounded-2xl sm:rounded-3xl p-2.5 sm:p-4 shadow-2xl flex flex-col justify-between">
                <div>
                  {/* Image with badges */}
                  <div className="relative w-full h-28 sm:h-48 rounded-xl sm:rounded-2xl overflow-hidden mb-2.5 sm:mb-4">
                    <img 
                      src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=800&auto=format&fit=crop" 
                      alt="Bye Bye Store"
                      className="w-full h-full object-cover"
                    />
                    
                    {/* Badge top-left: Açık / Kapalı */}
                    {isStoreOpen ? (
                      <div className="absolute top-1.5 left-1.5 sm:top-3 sm:left-3 bg-[#0d2a1f]/90 border border-emerald-500/30 text-emerald-400 text-[10px] sm:text-xs px-2 sm:px-3 py-0.5 sm:py-1 rounded-full font-medium flex items-center gap-1 backdrop-blur-md shadow-sm">
                        <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-emerald-400 animate-pulse" />
                        Açık
                      </div>
                    ) : (
                      <div className="absolute top-1.5 left-1.5 sm:top-3 sm:left-3 bg-[#2a0d0d]/90 border border-rose-500/30 text-rose-400 text-[10px] sm:text-xs px-2 sm:px-3 py-0.5 sm:py-1 rounded-full font-medium flex items-center gap-1 backdrop-blur-md shadow-sm">
                        <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-rose-500" />
                        Kapalı
                      </div>
                    )}
                  </div>

                  {/* Venue details */}
                  <div className="px-0.5 sm:px-1">
                    <div className="text-[10px] sm:text-xs font-medium text-zinc-400 mb-0.5">
                      Giyim
                    </div>
                    <h3 className="text-sm sm:text-xl font-bold text-white tracking-tight mb-0.5 sm:mb-1 truncate">
                      Bye Bye Store
                    </h3>

                    <div className="flex items-center gap-1 text-zinc-400 text-[10px] sm:text-xs font-medium mb-1.5 sm:mb-2.5">
                      <MapPin className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#F97316] shrink-0" />
                      <span className="truncate">Adapazarı, Sakarya</span>
                    </div>

                    <p className="text-[10px] sm:text-xs text-zinc-400 font-light mb-2.5 sm:mb-4 line-clamp-2 leading-tight">
                      Lüks Giyim &bull; Özel Tasarım &bull; Aksesuar &bull; Trend Koleksiyonlar
                    </p>
                  </div>
                </div>

                <div className="px-0.5 sm:px-1 pt-1 sm:pt-2">
                  <div className="w-full py-2 sm:py-3 px-1.5 sm:px-3 bg-transparent border border-[#3A3A3A] hover:bg-[#1A1A1A] hover:border-[#F97316] text-white font-extrabold text-[10px] sm:text-sm uppercase tracking-wider rounded-xl sm:rounded-2xl text-center transition-all duration-200 cursor-pointer select-none truncate">
                    YAKINDA UĞRA'DA
                  </div>
                </div>
              </div>

              {/* Venue 3: Eczane */}
              <div className="w-full bg-[#161616]/90 backdrop-blur-xl border border-white/10 rounded-2xl sm:rounded-3xl p-2.5 sm:p-4 shadow-2xl flex flex-col justify-between">
                <div>
                  {/* Image with badges */}
                  <div className="relative w-full h-28 sm:h-48 rounded-xl sm:rounded-2xl overflow-hidden mb-2.5 sm:mb-4">
                    <img 
                      src="https://images.unsplash.com/photo-1586015555751-63bb77f4322a?q=80&w=800&auto=format&fit=crop" 
                      alt="Eczane"
                      className="w-full h-full object-cover"
                    />
                    
                    {/* Badge top-left: Açık / Kapalı */}
                    {isPharmacyOpen ? (
                      <div className="absolute top-1.5 left-1.5 sm:top-3 sm:left-3 bg-[#0d2a1f]/90 border border-emerald-500/30 text-emerald-400 text-[10px] sm:text-xs px-2 sm:px-3 py-0.5 sm:py-1 rounded-full font-medium flex items-center gap-1 backdrop-blur-md shadow-sm">
                        <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-emerald-400 animate-pulse" />
                        Açık
                      </div>
                    ) : (
                      <div className="absolute top-1.5 left-1.5 sm:top-3 sm:left-3 bg-[#2a0d0d]/90 border border-rose-500/30 text-rose-400 text-[10px] sm:text-xs px-2 sm:px-3 py-0.5 sm:py-1 rounded-full font-medium flex items-center gap-1 backdrop-blur-md shadow-sm">
                        <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-rose-500" />
                        Kapalı
                      </div>
                    )}
                  </div>

                  {/* Venue details */}
                  <div className="px-0.5 sm:px-1">
                    <div className="text-[10px] sm:text-xs font-medium text-zinc-400 mb-0.5">
                      Eczane
                    </div>
                    <h3 className="text-sm sm:text-xl font-bold text-white tracking-tight mb-0.5 sm:mb-1 truncate">
                      Yakında Burada
                    </h3>

                    <div className="flex items-center gap-1 text-zinc-400 text-[10px] sm:text-xs font-medium mb-1.5 sm:mb-2.5">
                      <MapPin className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#F97316] shrink-0" />
                      <span className="truncate">Adapazarı, Sakarya</span>
                    </div>

                    <p className="text-[10px] sm:text-xs text-zinc-400 font-light mb-2.5 sm:mb-4 line-clamp-2 leading-tight">
                      Vitamin &bull; Kişisel Bakım &bull; Sağlık Ürünleri
                    </p>
                  </div>
                </div>

                <div className="px-0.5 sm:px-1 pt-1 sm:pt-2">
                  <div className="w-full py-2 sm:py-3 px-1.5 sm:px-3 bg-transparent border border-[#3A3A3A] hover:bg-[#1A1A1A] hover:border-[#F97316] text-white font-extrabold text-[10px] sm:text-sm uppercase tracking-wider rounded-xl sm:rounded-2xl text-center transition-all duration-200 cursor-pointer select-none truncate">
                    YAKINDA UĞRA'DA
                  </div>
                </div>
              </div>

              {/* Venue 4: Petshop */}
              <div className="w-full bg-[#161616]/90 backdrop-blur-xl border border-white/10 rounded-2xl sm:rounded-3xl p-2.5 sm:p-4 shadow-2xl flex flex-col justify-between">
                <div>
                  {/* Image with badges */}
                  <div className="relative w-full h-28 sm:h-48 rounded-xl sm:rounded-2xl overflow-hidden mb-2.5 sm:mb-4">
                    <img 
                      src="https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?q=80&w=800&auto=format&fit=crop" 
                      alt="Petshop"
                      className="w-full h-full object-cover"
                    />
                    
                    {/* Badge top-left: Açık / Kapalı */}
                    {isPetshopOpen ? (
                      <div className="absolute top-1.5 left-1.5 sm:top-3 sm:left-3 bg-[#0d2a1f]/90 border border-emerald-500/30 text-emerald-400 text-[10px] sm:text-xs px-2 sm:px-3 py-0.5 sm:py-1 rounded-full font-medium flex items-center gap-1 backdrop-blur-md shadow-sm">
                        <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-emerald-400 animate-pulse" />
                        Açık
                      </div>
                    ) : (
                      <div className="absolute top-1.5 left-1.5 sm:top-3 sm:left-3 bg-[#2a0d0d]/90 border border-rose-500/30 text-rose-400 text-[10px] sm:text-xs px-2 sm:px-3 py-0.5 sm:py-1 rounded-full font-medium flex items-center gap-1 backdrop-blur-md shadow-sm">
                        <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-rose-500" />
                        Kapalı
                      </div>
                    )}
                  </div>

                  {/* Venue details */}
                  <div className="px-0.5 sm:px-1">
                    <div className="text-[10px] sm:text-xs font-medium text-zinc-400 mb-0.5">
                      Petshop
                    </div>
                    <h3 className="text-sm sm:text-xl font-bold text-white tracking-tight mb-0.5 sm:mb-1 truncate">
                      Yakında Burada
                    </h3>

                    <div className="flex items-center gap-1 text-zinc-400 text-[10px] sm:text-xs font-medium mb-1.5 sm:mb-2.5">
                      <MapPin className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#F97316] shrink-0" />
                      <span className="truncate">Adapazarı, Sakarya</span>
                    </div>

                    <p className="text-[10px] sm:text-xs text-zinc-400 font-light mb-2.5 sm:mb-4 line-clamp-2 leading-tight">
                      Mama &bull; Oyuncak &bull; Aksesuar &bull; Bakım Ürünleri
                    </p>
                  </div>
                </div>

                <div className="px-0.5 sm:px-1 pt-1 sm:pt-2">
                  <div className="w-full py-2 sm:py-3 px-1.5 sm:px-3 bg-transparent border border-[#3A3A3A] hover:bg-[#1A1A1A] hover:border-[#F97316] text-white font-extrabold text-[10px] sm:text-sm uppercase tracking-wider rounded-xl sm:rounded-2xl text-center transition-all duration-200 cursor-pointer select-none truncate">
                    YAKINDA UĞRA'DA
                  </div>
                </div>
              </div>

              {/* Venue 5: Çiçekçi */}
              <div className="w-full bg-[#161616]/90 backdrop-blur-xl border border-white/10 rounded-2xl sm:rounded-3xl p-2.5 sm:p-4 shadow-2xl flex flex-col justify-between">
                <div>
                  {/* Image with badges */}
                  <div className="relative w-full h-28 sm:h-48 rounded-xl sm:rounded-2xl overflow-hidden mb-2.5 sm:mb-4">
                    <img 
                      src="https://images.unsplash.com/photo-1563241527-3004b7be0ffd?q=80&w=800&auto=format&fit=crop" 
                      alt="Çiçekçi"
                      className="w-full h-full object-cover"
                    />
                    
                    {/* Badge top-left: Açık / Kapalı */}
                    {isFloristOpen ? (
                      <div className="absolute top-1.5 left-1.5 sm:top-3 sm:left-3 bg-[#0d2a1f]/90 border border-emerald-500/30 text-emerald-400 text-[10px] sm:text-xs px-2 sm:px-3 py-0.5 sm:py-1 rounded-full font-medium flex items-center gap-1 backdrop-blur-md shadow-sm">
                        <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-emerald-400 animate-pulse" />
                        Açık
                      </div>
                    ) : (
                      <div className="absolute top-1.5 left-1.5 sm:top-3 sm:left-3 bg-[#2a0d0d]/90 border border-rose-500/30 text-rose-400 text-[10px] sm:text-xs px-2 sm:px-3 py-0.5 sm:py-1 rounded-full font-medium flex items-center gap-1 backdrop-blur-md shadow-sm">
                        <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-rose-500" />
                        Kapalı
                      </div>
                    )}
                  </div>

                  {/* Venue details */}
                  <div className="px-0.5 sm:px-1">
                    <div className="text-[10px] sm:text-xs font-medium text-zinc-400 mb-0.5">
                      Çiçekçi
                    </div>
                    <h3 className="text-sm sm:text-xl font-bold text-white tracking-tight mb-0.5 sm:mb-1 truncate">
                      Yakında Burada
                    </h3>

                    <div className="flex items-center gap-1 text-zinc-400 text-[10px] sm:text-xs font-medium mb-1.5 sm:mb-2.5">
                      <MapPin className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#F97316] shrink-0" />
                      <span className="truncate">Adapazarı, Sakarya</span>
                    </div>

                    <p className="text-[10px] sm:text-xs text-zinc-400 font-light mb-2.5 sm:mb-4 line-clamp-2 leading-tight">
                      Buket &bull; Hediye &bull; Özel Günler
                    </p>
                  </div>
                </div>

                <div className="px-0.5 sm:px-1 pt-1 sm:pt-2">
                  <div className="w-full py-2 sm:py-3 px-1.5 sm:px-3 bg-transparent border border-[#3A3A3A] hover:bg-[#1A1A1A] hover:border-[#F97316] text-white font-extrabold text-[10px] sm:text-sm uppercase tracking-wider rounded-xl sm:rounded-2xl text-center transition-all duration-200 cursor-pointer select-none truncate">
                    YAKINDA UĞRA'DA
                  </div>
                </div>
              </div>

              {/* Venue 6: Market */}
              <div className="w-full bg-[#161616]/90 backdrop-blur-xl border border-white/10 rounded-2xl sm:rounded-3xl p-2.5 sm:p-4 shadow-2xl flex flex-col justify-between">
                <div>
                  {/* Image with badges */}
                  <div className="relative w-full h-28 sm:h-48 rounded-xl sm:rounded-2xl overflow-hidden mb-2.5 sm:mb-4">
                    <img 
                      src="https://images.unsplash.com/photo-1578916171728-46686eac8d58?q=80&w=800&auto=format&fit=crop" 
                      alt="Market"
                      className="w-full h-full object-cover"
                    />
                    
                    {/* Badge top-left: Açık / Kapalı */}
                    {isMarketOpen ? (
                      <div className="absolute top-1.5 left-1.5 sm:top-3 sm:left-3 bg-[#0d2a1f]/90 border border-emerald-500/30 text-emerald-400 text-[10px] sm:text-xs px-2 sm:px-3 py-0.5 sm:py-1 rounded-full font-medium flex items-center gap-1 backdrop-blur-md shadow-sm">
                        <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-emerald-400 animate-pulse" />
                        Açık
                      </div>
                    ) : (
                      <div className="absolute top-1.5 left-1.5 sm:top-3 sm:left-3 bg-[#2a0d0d]/90 border border-rose-500/30 text-rose-400 text-[10px] sm:text-xs px-2 sm:px-3 py-0.5 sm:py-1 rounded-full font-medium flex items-center gap-1 backdrop-blur-md shadow-sm">
                        <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-rose-500" />
                        Kapalı
                      </div>
                    )}
                  </div>

                  {/* Venue details */}
                  <div className="px-0.5 sm:px-1">
                    <div className="text-[10px] sm:text-xs font-medium text-zinc-400 mb-0.5">
                      Market
                    </div>
                    <h3 className="text-sm sm:text-xl font-bold text-white tracking-tight mb-0.5 sm:mb-1 truncate">
                      Yakında Burada
                    </h3>

                    <div className="flex items-center gap-1 text-zinc-400 text-[10px] sm:text-xs font-medium mb-1.5 sm:mb-2.5">
                      <MapPin className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#F97316] shrink-0" />
                      <span className="truncate">Adapazarı, Sakarya</span>
                    </div>

                    <p className="text-[10px] sm:text-xs text-zinc-400 font-light mb-2.5 sm:mb-4 line-clamp-2 leading-tight">
                      Günlük İhtiyaçlar &bull; Atıştırmalık &bull; İçecek
                    </p>
                  </div>
                </div>

                <div className="px-0.5 sm:px-1 pt-1 sm:pt-2">
                  <div className="w-full py-2 sm:py-3 px-1.5 sm:px-3 bg-transparent border border-[#3A3A3A] hover:bg-[#1A1A1A] hover:border-[#F97316] text-white font-extrabold text-[10px] sm:text-sm uppercase tracking-wider rounded-xl sm:rounded-2xl text-center transition-all duration-200 cursor-pointer select-none truncate">
                    YAKINDA UĞRA'DA
                  </div>
                </div>
              </div>

              {/* Venue 7: Kozmetik */}
              <div className="w-full bg-[#161616]/90 backdrop-blur-xl border border-white/10 rounded-2xl sm:rounded-3xl p-2.5 sm:p-4 shadow-2xl flex flex-col justify-between">
                <div>
                  {/* Image with badges */}
                  <div className="relative w-full h-28 sm:h-48 rounded-xl sm:rounded-2xl overflow-hidden mb-2.5 sm:mb-4">
                    <img 
                      src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?q=80&w=800&auto=format&fit=crop" 
                      alt="Kozmetik"
                      className="w-full h-full object-cover"
                    />
                    
                    {/* Badge top-left: Açık / Kapalı */}
                    {isTechOpen ? (
                      <div className="absolute top-1.5 left-1.5 sm:top-3 sm:left-3 bg-[#0d2a1f]/90 border border-emerald-500/30 text-emerald-400 text-[10px] sm:text-xs px-2 sm:px-3 py-0.5 sm:py-1 rounded-full font-medium flex items-center gap-1 backdrop-blur-md shadow-sm">
                        <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-emerald-400 animate-pulse" />
                        Açık
                      </div>
                    ) : (
                      <div className="absolute top-1.5 left-1.5 sm:top-3 sm:left-3 bg-[#2a0d0d]/90 border border-rose-500/30 text-rose-400 text-[10px] sm:text-xs px-2 sm:px-3 py-0.5 sm:py-1 rounded-full font-medium flex items-center gap-1 backdrop-blur-md shadow-sm">
                        <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-rose-500" />
                        Kapalı
                      </div>
                    )}
                  </div>

                  {/* Venue details */}
                  <div className="px-0.5 sm:px-1">
                    <div className="text-[10px] sm:text-xs font-medium text-zinc-400 mb-0.5">
                      Kozmetik
                    </div>
                    <h3 className="text-sm sm:text-xl font-bold text-white tracking-tight mb-0.5 sm:mb-1 truncate">
                      Yakında Burada
                    </h3>

                    <div className="flex items-center gap-1 text-zinc-400 text-[10px] sm:text-xs font-medium mb-1.5 sm:mb-2.5">
                      <MapPin className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#F97316] shrink-0" />
                      <span className="truncate">Adapazarı, Sakarya</span>
                    </div>

                    <p className="text-[10px] sm:text-xs text-zinc-400 font-light mb-2.5 sm:mb-4 line-clamp-2 leading-tight">
                      Makyaj &bull; Cilt Bakımı &bull; Parfüm &bull; Kişisel Bakım
                    </p>
                  </div>
                </div>

                <div className="px-0.5 sm:px-1 pt-1 sm:pt-2">
                  <div className="w-full py-2 sm:py-3 px-1.5 sm:px-3 bg-transparent border border-[#3A3A3A] hover:bg-[#1A1A1A] hover:border-[#F97316] text-white font-extrabold text-[10px] sm:text-sm uppercase tracking-wider rounded-xl sm:rounded-2xl text-center transition-all duration-200 cursor-pointer select-none truncate">
                    YAKINDA UĞRA'DA
                  </div>
                </div>
              </div>

              {/* Venue 8: Berber / Kuaför */}
              <div className="w-full bg-[#161616]/90 backdrop-blur-xl border border-white/10 rounded-2xl sm:rounded-3xl p-2.5 sm:p-4 shadow-2xl flex flex-col justify-between">
                <div>
                  {/* Image with badges */}
                  <div className="relative w-full h-28 sm:h-48 rounded-xl sm:rounded-2xl overflow-hidden mb-2.5 sm:mb-4">
                    <img 
                      src="https://images.unsplash.com/photo-1585747860715-2ba37e788b70?q=80&w=800&auto=format&fit=crop" 
                      alt="Berber / Kuaför"
                      className="w-full h-full object-cover"
                    />
                    
                    {/* Badge top-left: Açık / Kapalı */}
                    {isBarberOpen ? (
                      <div className="absolute top-1.5 left-1.5 sm:top-3 sm:left-3 bg-[#0d2a1f]/90 border border-emerald-500/30 text-emerald-400 text-[10px] sm:text-xs px-2 sm:px-3 py-0.5 sm:py-1 rounded-full font-medium flex items-center gap-1 backdrop-blur-md shadow-sm">
                        <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-emerald-400 animate-pulse" />
                        Açık
                      </div>
                    ) : (
                      <div className="absolute top-1.5 left-1.5 sm:top-3 sm:left-3 bg-[#2a0d0d]/90 border border-rose-500/30 text-rose-400 text-[10px] sm:text-xs px-2 sm:px-3 py-0.5 sm:py-1 rounded-full font-medium flex items-center gap-1 backdrop-blur-md shadow-sm">
                        <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-rose-500" />
                        Kapalı
                      </div>
                    )}
                  </div>

                  {/* Venue details */}
                  <div className="px-0.5 sm:px-1">
                    <div className="text-[10px] sm:text-xs font-medium text-zinc-400 mb-0.5">
                      Berber / Kuaför
                    </div>
                    <h3 className="text-sm sm:text-xl font-bold text-white tracking-tight mb-0.5 sm:mb-1 truncate">
                      Yakında Burada
                    </h3>

                    <div className="flex items-center gap-1 text-zinc-400 text-[10px] sm:text-xs font-medium mb-1.5 sm:mb-2.5">
                      <MapPin className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#F97316] shrink-0" />
                      <span className="truncate">Adapazarı, Sakarya</span>
                    </div>

                    <p className="text-[10px] sm:text-xs text-zinc-400 font-light mb-2.5 sm:mb-4 line-clamp-2 leading-tight">
                      Saç Kesimi &bull; Bakım &bull; Randevu
                    </p>
                  </div>
                </div>

                <div className="px-0.5 sm:px-1 pt-1 sm:pt-2">
                  <div className="w-full py-2 sm:py-3 px-1.5 sm:px-3 bg-transparent border border-[#3A3A3A] hover:bg-[#1A1A1A] hover:border-[#F97316] text-white font-extrabold text-[10px] sm:text-sm uppercase tracking-wider rounded-xl sm:rounded-2xl text-center transition-all duration-200 cursor-pointer select-none truncate">
                    YAKINDA UĞRA'DA
                  </div>
                </div>
              </div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

