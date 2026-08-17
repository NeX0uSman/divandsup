'use client';

import React, { useState, useEffect } from 'react';
import Script from 'next/script';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Phone, 
  MapPin, 
  Star, 
  CheckCircle2, 
  Award, 
  ChevronRight, 
  Clock, 
  ShieldCheck, 
  Heart,
  HelpCircle,
  Mail,
  ArrowUpRight,
  Menu,
  X
} from 'lucide-react';

export default function Home() {
  const [activeCategory, setActiveCategory] = useState<'all' | 'beginners' | 'advanced' | 'pro'>('all');
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const courses = [
    {
      id: 'intro',
      title: 'Pierwsze Zanurzenie (Lekcja Próbna)',
      category: 'beginners',
      tag: 'Dla początkujących',
      desc: 'Indywidualne zajęcia na basenie z instruktorem. Jesteśmy obok w każdej sekundzie. Cały sprzęt zapewniamy na miejscu.',
      duration: '2-3 godziny',
      price: 'od 150 PLN'
    },
    {
      id: 'owd',
      title: 'Pełny Kurs Podstawowy (Open Water Diver)',
      category: 'beginners',
      tag: 'Najpopularniejszy',
      desc: 'Kompleksowe szkolenie dające międzynarodowy certyfikat. Uprawnia do nurkowania do głębokości 18 metrów na całym świecie.',
      duration: '4-5 dni',
      price: 'od 1200 PLN'
    },
    {
      id: 'kids',
      title: 'Nurkowanie dla Dzieci i Wnuków',
      category: 'beginners',
      tag: 'Dla całej rodziny',
      desc: 'Bezpieczne i spokojne zajęcia na basenie z naciskiem na łagodną adaptację do wody i dobrą zabawę.',
      duration: 'Zajęcia cykliczne',
      price: 'od 120 PLN'
    },
    {
      id: 'aowd',
      title: 'Kurs Zaawansowany (AOWD)',
      category: 'advanced',
      tag: 'Rozwój pasji',
      desc: 'Doskonalenie pływalności, nurkowania głębokie oraz nawigacja podwodna dla osób posiadających już certyfikat.',
      duration: '2-3 dni',
      price: 'Zapytaj o cenę'
    },
    {
      id: 'sidemount',
      title: 'Szkolenie SideMount (Butle Boczne)',
      category: 'advanced',
      tag: 'Wygoda dla kręgosłupa',
      desc: 'Specjalna konfiguracja sprzętu, która odciąża kręgosłup i ułatwia wchodzenie do wody oraz poruszanie się.',
      duration: '3 dni',
      price: 'Zapytaj o cenę'
    },
    {
      id: 'nitrox',
      title: 'Kursy Nitrox (Wzbogacone Powietrze)',
      category: 'pro',
      tag: 'Zdrowie i bezpieczeństwo',
      desc: 'Nurkowanie na specjalnych mieszankach oddechowych, które zmniejszają zmęczenie organizmu po wyjściu z wody.',
      duration: '1-2 dni',
      price: 'Zapytaj o cenę'
    }
  ];

  const blogPosts = [
    {
      id: 1,
      title: 'Jak pokonać obawę przed pierwszym zanurzeniem pod wodę?',
      date: '12 Maja 2026',
      readTime: '4 min czytania',
      desc: 'Stres przed wejściem pod wodę jest czymś absolutnie naturalnym. Przeczytaj nasze sprawdzone metody na spokojne opanowanie oddechu.',
      image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 2,
      title: 'Co zabrać ze sobą na pierwsze zajęcia nurkowe na basenie?',
      date: '03 Maja 2026',
      readTime: '3 min czytania',
      desc: 'Nie musisz kupować drogiego sprzętu! Zobacz krótki poradnik, co warto spakować do torby na basen.',
      image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 3,
      title: 'Dlaczego nurkowanie to doskonała aktywność w każdym wieku?',
      date: '28 Kwietnia 2026',
      readTime: '5 min czytania',
      desc: 'Stan nieważkości w wodzie odciąża stawy i kręgosłup. Dowiedz się, dlaczego nasi starsi kursanci czują się po zajęciach tak wypoczęci.',
      image: 'https://images.unsplash.com/photo-1682687982501-1e58ab814714?auto=format&fit=crop&w=600&q=80'
    }
  ];

  const filteredCourses = activeCategory === 'all' 
    ? courses 
    : courses.filter(c => c.category === activeCategory);

  const bubbles = Array.from({ length: 12 });

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans antialiased text-base overflow-x-clip">
      
      {/* FLOATING ACTION BUTTON */}
      <motion.a 
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        href="tel:+48600000000"
        className="fixed bottom-4 right-4 md:bottom-6 md:right-6 z-50 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold p-3.5 md:p-4 md:px-6 rounded-full shadow-2xl flex items-center gap-3 border-2 border-white"
      >
        <Phone size={22} className="animate-bounce" />
        <span className="hidden md:inline font-black text-base">Zadzwoń do instruktora</span>
      </motion.a>

      {/* TOP BAR */}
      <div className="bg-[#0B2545] text-slate-100 text-xs md:text-sm py-2 px-4 md:px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-1.5 sm:gap-2">
          <div className="flex items-center gap-2 text-center sm:text-left">
            <MapPin size={15} className="text-[#00A8E8] shrink-0" />
            <span className="font-medium text-[11px] sm:text-xs md:text-sm">Baza w Poznaniu: Termy Maltańskie oraz baseny miejskie</span>
          </div>
          <div className="flex items-center gap-4 sm:gap-6">
            <div className="flex items-center gap-1 text-amber-300 font-bold text-[11px] sm:text-xs md:text-sm">
              <Star size={14} className="fill-amber-300 shrink-0" />
              <span>Ocena 5.0 w Google</span>
            </div>
            <a href="tel:+48600000000" className="font-bold text-white hover:text-[#00A8E8] transition-colors flex items-center gap-1.5 underline underline-offset-4 text-[11px] sm:text-xs md:text-sm">
              <Phone size={13} className="text-[#00A8E8]" />
              <span>+48 600 000 000</span>
            </a>
          </div>
        </div>
      </div>

      {/* HEADER */}
      <header 
        className={`sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 transition-all duration-300 ${
          isScrolled ? 'h-16 shadow-md' : 'h-16 md:h-20 shadow-sm'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-6 h-full flex items-center justify-between">
          <a href="#" className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <div className={`bg-[#00A8E8] text-white font-black rounded-xl flex items-center justify-center transition-all duration-300 ${
              isScrolled ? 'w-9 h-9 text-base md:w-10 md:h-10 md:text-lg' : 'w-10 h-10 text-lg md:w-12 md:h-12 md:text-xl'
            }`}>
              DS
            </div>
            <div>
              <div className={`font-black tracking-tight text-[#0B2545] leading-none transition-all duration-300 ${
                isScrolled ? 'text-base md:text-lg' : 'text-base sm:text-lg md:text-xl'
              }`}>
                DIVING & SUPPORT
              </div>
              <div className="text-[9px] sm:text-[10px] font-bold text-slate-500 tracking-wider uppercase mt-0.5">
                Szkoła Nurkowania Poznań
              </div>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8 font-semibold text-sm xl:text-base text-[#0B2545]">
            <a href="#kursy" className="hover:text-[#00A8E8] transition-colors whitespace-nowrap">Oferta Kursów</a>
            <a href="#bezpieczenstwo" className="hover:text-[#00A8E8] transition-colors whitespace-nowrap">Bezpieczeństwo</a>
            <a href="#blog" className="hover:text-[#00A8E8] transition-colors whitespace-nowrap">Poradnik & Blog</a>
            <a href="#opinie" className="hover:text-[#00A8E8] transition-colors whitespace-nowrap">Opinie</a>
            <a href="#faq" className="hover:text-[#00A8E8] transition-colors whitespace-nowrap">FAQ</a>
          </nav>

          <div className="flex items-center gap-2">
            <a 
              href="tel:+48600000000" 
              className={`bg-[#00A8E8] text-white font-bold rounded-xl hover:bg-[#0090C7] transition-all shadow-sm flex items-center gap-1.5 sm:gap-2 shrink-0 ${
                isScrolled ? 'px-3 py-1.5 text-xs md:px-4 md:py-2 md:text-sm' : 'px-3.5 py-2 text-xs md:px-5 md:py-2.5 md:text-sm'
              }`}
            >
              <Phone size={15} />
              <span className="whitespace-nowrap">Kontakt</span>
            </a>

            {/* Mobile Menu Toggle Button with Animated Icon Swap */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg lg:hidden text-slate-700 hover:bg-slate-100 transition-colors focus:outline-none overflow-hidden relative"
              aria-label="Toggle mobile menu"
            >
              <AnimatePresence mode="wait" initial={false}>
                {mobileMenuOpen ? (
                  <motion.div
                    key="close"
                    initial={{ rotate: -90, opacity: 0, scale: 0.5 }}
                    animate={{ rotate: 0, opacity: 1, scale: 1 }}
                    exit={{ rotate: 90, opacity: 0, scale: 0.5 }}
                    transition={{ duration: 0.2 }}
                  >
                    <X size={24} />
                  </motion.div>
                ) : (
                  <motion.div
                    key="menu"
                    initial={{ rotate: 90, opacity: 0, scale: 0.5 }}
                    animate={{ rotate: 0, opacity: 1, scale: 1 }}
                    exit={{ rotate: -90, opacity: 0, scale: 0.5 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Menu size={24} />
                  </motion.div>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: 'easeInOut' }}
              className="lg:hidden bg-white border-b border-slate-200 overflow-hidden px-6 py-4 shadow-lg"
            >
              <nav className="flex flex-col gap-3 font-semibold text-sm text-[#0B2545]">
                <a 
                  href="#kursy" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-1.5 hover:text-[#00A8E8] transition-colors"
                >
                  Oferta Kursów
                </a>
                <a 
                  href="#bezpieczenstwo" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-1.5 hover:text-[#00A8E8] transition-colors"
                >
                  Bezpieczeństwo
                </a>
                <a 
                  href="#blog" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-1.5 hover:text-[#00A8E8] transition-colors"
                >
                  Poradnik & Blog
                </a>
                <a 
                  href="#opinie" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-1.5 hover:text-[#00A8E8] transition-colors"
                >
                  Opinie
                </a>
                <a 
                  href="#faq" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-1.5 hover:text-[#00A8E8] transition-colors"
                >
                  FAQ
                </a>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* HERO SECTION */}
      <section className="relative bg-gradient-to-b from-sky-100/70 via-blue-50/50 to-slate-50 py-12 md:py-24 border-b border-slate-200 overflow-hidden">
        
        {/* Floating Water Bubbles */}
        <div className="absolute inset-0 pointer-events-none z-0">
          {bubbles.map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full border border-sky-300/80 bg-gradient-to-tr from-sky-200/60 to-white/80 shadow-[0_0_12px_rgba(56,189,248,0.35)] backdrop-blur-[1px]"
              style={{
                width: 16 + (i % 5) * 10,
                height: 16 + (i % 5) * 10,
                left: `${(i * 8.3) + 2}%`,
                bottom: '-60px'
              }}
              animate={{
                y: ['0px', '-850px'],
                x: [0, (i % 2 === 0 ? 40 : -40), (i % 2 === 0 ? -20 : 20)],
                opacity: [0, 0.95, 0.95, 0],
                scale: [0.8, 1.2, 1]
              }}
              transition={{
                duration: 7 + (i % 3) * 2.5,
                repeat: Infinity,
                delay: i * 0.6,
                ease: 'easeInOut'
              }}
            />
          ))}
        </div>

        <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-7 space-y-5 md:space-y-6"
            >
              <div className="inline-flex items-center gap-2 bg-blue-100 text-[#00A8E8] font-bold text-[11px] sm:text-xs uppercase tracking-wider px-3 py-1.5 rounded-lg border border-blue-200 shadow-sm">
                <ShieldCheck size={16} className="shrink-0" />
                <span>Bezpieczna nauka bez pośpiechu i stresu</span>
              </div>

              <h1 className="text-2xl sm:text-4xl md:text-5xl font-black text-[#0B2545] leading-[1.18]">
                Nurkuj w pełnym komforcie i absolutnym spokoju.
              </h1>

              <p className="text-slate-700 text-sm sm:text-base md:text-lg leading-relaxed">
                Marzysz o tym, aby spróbować nurkowania lub podarować niezwykłe emocje bliskim? Uczymy spokojnie, krok po kroku i w kameralnych grupach. Cały sprzęt dobieramy indywidualnie dla każdego uczestnika.
              </p>

              <div className="grid sm:grid-cols-2 gap-2.5 sm:gap-3 text-xs sm:text-sm font-bold text-slate-800 pt-1 sm:pt-2">
                <div className="flex items-center gap-2.5 bg-white/90 backdrop-blur-sm p-3 rounded-xl border border-slate-200/80 shadow-sm">
                  <CheckCircle2 className="text-emerald-600 shrink-0" size={18} />
                  <span>Małe grupy (2-4 osoby)</span>
                </div>
                <div className="flex items-center gap-2.5 bg-white/90 backdrop-blur-sm p-3 rounded-xl border border-slate-200/80 shadow-sm">
                  <CheckCircle2 className="text-emerald-600 shrink-0" size={18} />
                  <span>Instruktor obok w wodzie</span>
                </div>
                <div className="flex items-center gap-2.5 bg-white/90 backdrop-blur-sm p-3 rounded-xl border border-slate-200/80 shadow-sm">
                  <CheckCircle2 className="text-emerald-600 shrink-0" size={18} />
                  <span>Pełny sprzęt w cenie</span>
                </div>
                <div className="flex items-center gap-2.5 bg-white/90 backdrop-blur-sm p-3 rounded-xl border border-slate-200/80 shadow-sm">
                  <CheckCircle2 className="text-emerald-600 shrink-0" size={18} />
                  <span>Elastyczny grafik</span>
                </div>
              </div>

              <div className="pt-3 sm:pt-4 flex flex-col sm:flex-row gap-4">
                <motion.a 
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                  href="tel:+48600000000" 
                  className="relative group overflow-hidden rounded-xl p-0.5 font-black text-slate-950 shadow-xl focus:outline-none transition-shadow hover:shadow-2xl hover:shadow-amber-500/20"
                >
                  <span className="absolute inset-0 bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 rounded-xl group-hover:scale-105 transition-transform duration-300" />
                  <span className="relative block px-6 sm:px-8 py-3.5 sm:py-4 bg-gradient-to-r from-amber-400 to-yellow-400 rounded-[10px] text-center text-base md:text-lg font-black flex items-center justify-center gap-2.5 sm:gap-3 text-slate-950 group-hover:bg-opacity-0 transition-all">
                    <Phone size={20} className="text-slate-950 fill-slate-950 transition-transform duration-300 group-hover:scale-110" />
                    <span>Zadzwoń i zapytaj o szczegóły</span>
                  </span>
                </motion.a>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:col-span-5"
            >
              <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl border-4 border-[#00A8E8]/30 aspect-[4/3] sm:aspect-[4/5] flex items-end p-5 sm:p-6 text-white group ring-1 ring-black/10">
                <img 
                  src="https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=800&q=80" 
                  alt="Instruktor pomagający na basenie" 
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B2545] via-[#0B2545]/40 to-transparent z-10" />
                
                <div className="relative z-20 space-y-1.5 sm:space-y-2">
                  <span className="bg-[#00A8E8] text-white font-bold text-[9px] sm:text-[10px] px-2.5 py-0.5 sm:py-1 rounded-full uppercase tracking-wider shadow-md inline-block">
                    Troska o każdego kursanta
                  </span>
                  <h3 className="text-xl sm:text-2xl font-black text-white">Indywidualne Podejście</h3>
                  <p className="text-slate-200 text-xs md:text-sm leading-relaxed">
                    Pierwsze zajęcia odbywają się na płytkiej wodzie w basenie, aby w pełni oswoić się ze sprzętem w bezpiecznych warunkach.
                  </p>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* SAFETY SECTION */}
      <section id="bezpieczenstwo" className="py-12 md:py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="text-center max-w-2xl mx-auto space-y-2 mb-8 md:mb-12">
            <span className="text-[#00A8E8] font-bold text-xs uppercase tracking-wider">Maksymalny komfort</span>
            <h2 className="text-2xl md:text-3xl font-black text-[#0B2545]">Jak wyglądają nasze zajęcia</h2>
            <p className="text-slate-600 text-sm md:text-base">Usunęliśmy wszelki pośpiech i niepewność, aby nauka była czystą przyjemnością.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <motion.div whileHover={{ y: -6, rotate: -1 }} className="bg-slate-50 p-5 sm:p-6 rounded-2xl border border-slate-200 space-y-3 transition-shadow hover:shadow-lg">
              <div className="w-12 h-12 bg-blue-100 text-[#00A8E8] rounded-xl flex items-center justify-center font-bold">
                <Heart size={24} />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-[#0B2545]">Cierpliwość i wyrozumiałość</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Dostosowujemy tempo do Twoich potrzeb. Jeśli potrzebujesz więcej czasu na oswojenie się z wodą — poświęcimy Ci dokładnie tyle uwagi, ile trzeba.
              </p>
            </motion.div>

            <motion.div whileHover={{ y: -6, rotate: 1 }} className="bg-slate-50 p-5 sm:p-6 rounded-2xl border border-slate-200 space-y-3 transition-shadow hover:shadow-lg">
              <div className="w-12 h-12 bg-blue-100 text-[#00A8E8] rounded-2xl flex items-center justify-center font-bold">
                <ShieldCheck size={24} />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-[#0B2545]">Niezawodny sprzęt</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Cały nasz sprzęt przechodzi regularne przeglądy techniczne. Pianki są ciepłe, maski miękkie, a powietrze w butlach idealnie czyste.
              </p>
            </motion.div>

            <motion.div whileHover={{ y: -6, rotate: -1 }} className="bg-slate-50 p-5 sm:p-6 rounded-2xl border border-slate-200 space-y-3 transition-shadow hover:shadow-lg">
              <div className="w-12 h-12 bg-blue-100 text-[#00A8E8] rounded-2xl flex items-center justify-center font-bold">
                <Award size={24} />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-[#0B2545]">Międzynarodowe Certyfikaty</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Po ukończeniu kursu otrzymujesz oficjalną licencję (RSTC/CMAS), uznawaną w bazach nurkowych na całym świecie.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* COURSES SECTION */}
      <section id="kursy" className="py-12 md:py-16 max-w-7xl mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-8 md:mb-10">
          <h2 className="text-2xl md:text-3xl font-black text-[#0B2545]">Wybierz program dla siebie</h2>
          <p className="text-slate-600 text-sm md:text-base">
            Kliknij wybraną kategorię poniżej, aby przefiltrować ofertę:
          </p>

          <div className="flex flex-wrap justify-center gap-1.5 sm:gap-2 pt-2">
            {[
              { id: 'all', label: 'Wszystkie kursy' },
              { id: 'beginners', label: 'Dla początkujących' },
              { id: 'advanced', label: 'Dla doświadczonych' },
              { id: 'pro', label: 'Specjalizacje' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveCategory(tab.id as any)}
                className={`px-3 py-1.5 sm:px-4 sm:py-2 rounded-xl font-bold text-xs md:text-sm transition-all duration-200 ${
                  activeCategory === tab.id 
                    ? 'bg-[#0B2545] text-white shadow-md scale-105' 
                    : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="min-h-[480px]">
          <AnimatePresence mode="popLayout">
            <motion.div 
              key={activeCategory}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="grid sm:grid-cols-2 md:grid-cols-3 gap-6"
            >
              {filteredCourses.map((course, idx) => (
                <motion.div 
                  key={course.id} 
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.25, delay: idx * 0.04 }}
                  whileHover={{ 
                    y: -6,
                    rotate: idx % 2 === 0 ? 1.2 : -1.2,
                    transition: { duration: 0.18, ease: 'easeOut' } 
                  }}
                  className="bg-white rounded-2xl border-2 border-slate-200/80 p-5 sm:p-6 shadow-sm hover:shadow-xl hover:border-[#00A8E8]/50 transition-colors flex flex-col justify-between group relative overflow-hidden"
                >
                  <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-[#00A8E8] to-[#0B2545] opacity-0 group-hover:opacity-100 transition-opacity" />

                  <div className="space-y-3">
                    <div className="flex justify-between items-start gap-2">
                      <span className="bg-blue-50 text-[#00A8E8] font-bold text-xs px-2.5 py-1 rounded-lg border border-blue-100 shrink-0">
                        {course.tag}
                      </span>
                      <span className="text-xs text-slate-500 font-medium flex items-center gap-1 shrink-0">
                        <Clock size={12} />
                        {course.duration}
                      </span>
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-[#0B2545] group-hover:text-[#00A8E8] transition-colors">{course.title}</h3>
                    <p className="text-slate-600 text-sm leading-relaxed">{course.desc}</p>
                  </div>

                  <div className="pt-6 mt-6 border-t border-slate-100 flex items-center justify-between">
                    <div>
                      <div className="text-[10px] text-slate-400 font-bold uppercase">Koszt</div>
                      <div className="text-base sm:text-lg font-black text-[#0B2545]">{course.price}</div>
                    </div>
                    <a 
                      href="tel:+48600000000" 
                      className="bg-[#00A8E8] text-white font-bold text-xs px-3.5 py-2.5 rounded-lg hover:bg-[#0090C7] transition-colors flex items-center gap-1 shadow-sm shrink-0"
                    >
                      <span>Zapisz się</span>
                      <ChevronRight size={14} />
                    </a>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* BLOG SECTION */}
      <section id="blog" className="py-12 md:py-16 bg-slate-100/70 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 md:mb-10 gap-3 md:gap-4">
            <div>
              <span className="text-[#00A8E8] font-bold text-xs uppercase tracking-wider">Poradnik nurka</span>
              <h2 className="text-2xl md:text-3xl font-black text-[#0B2545]">Warto przeczytać przed pierwszym zajęciami</h2>
            </div>
            <a href="#" className="font-bold text-sm text-[#00A8E8] hover:text-[#0090C7] flex items-center gap-1 shrink-0">
              <span>Zobacz wszystkie artykuły</span>
              <ArrowUpRight size={16} />
            </a>
          </div>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
            {blogPosts.map((post, i) => (
              <motion.article 
                key={post.id}
                whileHover={{ y: -6, rotate: i % 2 === 0 ? -1 : 1 }}
                className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-lg transition-all flex flex-col group"
              >
                <div className="relative h-44 sm:h-48 overflow-hidden">
                  <img 
                    src={post.image} 
                    alt={post.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-[#0B2545] font-bold text-[10px] px-2.5 py-1 rounded-md">
                    {post.readTime}
                  </div>
                </div>
                
                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="text-xs text-slate-400 font-medium">{post.date}</div>
                    <h3 className="font-bold text-base sm:text-lg text-[#0B2545] group-hover:text-[#00A8E8] transition-colors leading-snug">
                      {post.title}
                    </h3>
                    <p className="text-slate-600 text-sm leading-relaxed">
                      {post.desc}
                    </p>
                  </div>

                  <div className="pt-2 flex items-center gap-1 text-xs font-bold text-[#00A8E8]">
                    <span>Czytaj więcej</span>
                    <ChevronRight size={14} />
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* REVIEWS SECTION WITH JOTFORM GOOGLE REVIEWS INTEGRATION */}
      <section id="opinie" className="py-12 md:py-16 bg-slate-100/80 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="text-center max-w-2xl mx-auto space-y-2 mb-8 md:mb-10">
            <div className="flex justify-center items-center gap-1 text-amber-400 mb-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={20} className="fill-amber-400" />
              ))}
            </div>
            <h2 className="text-2xl md:text-3xl font-black text-[#0B2545]">Co mówią nasi kursanci</h2>
            <p className="text-slate-600 text-sm">Oficjalne opinie pobrane bezpośrednio z naszej wizytówki Google.</p>
          </div>

          {/* Jotform Google Reviews Widget Embed */}
          <div className="w-full min-h-[250px] flex justify-center items-center overflow-x-auto">
            <div id="JFWebsiteWidget-01a011fb3d287000852005daebbdabb28f7e" className="w-full"></div>
            <Script 
              src="https://www.jotform.com/website-widgets/embed/01a011fb3d287000852005daebbdabb28f7e" 
              strategy="lazyOnload" 
            />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-12 md:py-16 max-w-3xl mx-auto px-4 md:px-6">
        <div className="text-center space-y-2 mb-8 md:mb-10">
          <h2 className="text-2xl md:text-3xl font-black text-[#0B2545]">Często zadawane pytania</h2>
          <p className="text-slate-600 text-sm">Masz pytania? Chętnie rozwiejemy wątpliwości telefonicznie.</p>
        </div>

        <div className="space-y-3">
          {[
            { 
              q: 'Czy muszę umieć doskonale pływać?', 
              a: 'Zdecydowanie nie. Do pierwszego zanurzenia wystarczy podstawowa swoboda w wodzie. Podczas nurkowania używamy kamizelki wypornościowej, która sama utrzymuje nas na powierzchni.' 
            },
            { 
              q: 'Czy nurkowanie jest odpowiednie dla osób starszych?', 
              a: 'Tak! Nurkowanie nie wymaga dużego wysiłku fizycznego, ponieważ w wodzie ciało znajduje się w stanie nieważkości. Kluczowy jest brak poważnych przeciwwskazań zdrowotnych.' 
            },
            { 
              q: 'Czy muszę kupować własny sprzęt?', 
              a: 'Nie, zapewniamy kompletny i zdezynfekowany sprzęt: od pianki i maski, po płetwy i butle. Wszystko jest w cenie kursu.' 
            }
          ].map((item, i) => (
            <div key={i} className="bg-white p-4 sm:p-5 rounded-xl border border-slate-200 space-y-2">
              <h3 className="font-bold text-[#0B2545] text-sm sm:text-base flex items-start sm:items-center gap-2">
                <HelpCircle size={18} className="text-[#00A8E8] shrink-0 mt-0.5 sm:mt-0" />
                <span>{item.q}</span>
              </h3>
              <p className="text-slate-600 text-xs sm:text-sm pl-6 leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#07192E] text-slate-300 pt-12 md:pt-14 pb-8 border-t border-slate-800 text-sm">
        <div className="max-w-7xl mx-auto px-4 md:px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10 pb-10 md:pb-12 border-b border-slate-800">
          
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 bg-[#00A8E8] text-white font-black rounded-lg flex items-center justify-center text-base">
                DS
              </div>
              <span className="font-black text-white text-lg tracking-tight">DIVING & SUPPORT</span>
            </div>
            <p className="text-slate-400 text-xs leading-relaxed">
              Certyfikowane centrum szkolenia nurkowego w Poznaniu. Uczymy z pasją, cierpliwością i pełną dbałością o Twoje bezpieczeństwo.
            </p>
          </div>

          <div className="space-y-3">
            <div className="font-bold text-white text-sm uppercase tracking-wider">Nawigacja</div>
            <ul className="space-y-2 text-xs">
              <li><a href="#kursy" className="hover:text-[#00A8E8] transition-colors">Oferta Kursów</a></li>
              <li><a href="#bezpieczenstwo" className="hover:text-[#00A8E8] transition-colors">Bezpieczeństwo i Sprzęt</a></li>
              <li><a href="#blog" className="hover:text-[#00A8E8] transition-colors">Poradnik & Blog</a></li>
              <li><a href="#opinie" className="hover:text-[#00A8E8] transition-colors">Opinie Kursantów</a></li>
              <li><a href="#faq" className="hover:text-[#00A8E8] transition-colors">Pytania i Odpowiedzi</a></li>
            </ul>
          </div>

          <div className="space-y-3">
            <div className="font-bold text-white text-sm uppercase tracking-wider">Kontakt</div>
            <div className="space-y-2 text-xs">
              <div className="flex items-center gap-2">
                <Phone size={14} className="text-[#00A8E8]" />
                <a href="tel:+48600000000" className="hover:text-white transition-colors">+48 600 000 000</a>
              </div>
              <div className="flex items-center gap-2">
                <Mail size={14} className="text-[#00A8E8]" />
                <a href="mailto:kontakt@divingsupport.pl" className="hover:text-white transition-colors">kontakt@divingsupport.pl</a>
              </div>
              <div className="flex items-start gap-2">
                <MapPin size={14} className="text-[#00A8E8] shrink-0 mt-0.5" />
                <span>Termy Maltańskie / Baseny Poznań</span>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <div className="font-bold text-white text-sm uppercase tracking-wider">Partnerzy i Standardy</div>
            <p className="text-slate-400 text-xs">
              Szkolimy zgodnie z międzynarodowymi normami federacji nurkowych:
            </p>
            <div className="flex flex-wrap gap-2 pt-1 text-[11px] font-bold text-slate-300">
              <span className="bg-slate-800 px-2.5 py-1 rounded border border-slate-700">RSTC</span>
              <span className="bg-slate-800 px-2.5 py-1 rounded border border-slate-700">CMAS</span>
              <span className="bg-slate-800 px-2.5 py-1 rounded border border-slate-700">IDA</span>
              <span className="bg-slate-800 px-2.5 py-1 rounded border border-slate-700">DAN Partner</span>
            </div>
          </div>

        </div>

        <div className="max-w-7xl mx-auto px-4 md:px-6 pt-6 flex flex-col sm:flex-row justify-between items-center text-xs text-slate-500 gap-3 text-center sm:text-left">
          <div>© {new Date().getFullYear()} Diving & Support Poznań. Wszelkie prawa zastrzeżone.</div>
          <div className="flex gap-4">
            <a href="#" className="hover:text-slate-400 transition-colors">Polityka Prywatności</a>
            <a href="#" className="hover:text-slate-400 transition-colors">Regulamin Zajęć</a>
          </div>
        </div>
      </footer>

    </div>
  );
}