
import React, { useEffect, useState } from 'react';
import { HashRouter } from 'react-router-dom';
import Hero from './components/Hero';
import Concierge from './components/Concierge';
import InfoSection from './components/InfoSection';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Mail, Phone, ExternalLink, MapPin, Sparkles, Heart, Church } from 'lucide-react';

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const galleryItems = [
    {
      url: "https://images.unsplash.com/photo-1544427920-c49ccfb85579?auto=format&fit=crop&q=80&w=1000",
      title: "پرستش روحانی",
      subtitle: "در حضور خداوند"
    },
    {
      url: "https://images.unsplash.com/photo-1438232992991-995b7058bbb3?auto=format&fit=crop&q=80&w=1000",
      title: "نور کلام",
      subtitle: "هدایت برای مسیر زندگی"
    },
    {
      url: "https://images.unsplash.com/photo-1515162305285-0293e4767cc2?auto=format&fit=crop&q=80&w=1000",
      title: "اتحاد کلیسا",
      subtitle: "خانواده‌ای در مسیح"
    }
  ];

  return (
    <HashRouter>
      <div className="min-h-screen selection:bg-yellow-500 selection:text-black bg-[#050505] overflow-x-hidden" dir="rtl">
        {/* Progress Bar */}
        <motion.div className="fixed top-0 left-0 right-0 h-1 bg-yellow-500 origin-right z-[100]" style={{ scaleX }} />

        {/* Navigation */}
        <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${scrolled ? 'bg-[#050505]/85 backdrop-blur-3xl py-4 border-b border-white/5 shadow-2xl' : 'bg-transparent py-10'}`}>
          <div className="max-w-7xl mx-auto px-10 flex justify-between items-center">
            <div className="flex items-center gap-5 group cursor-pointer" dir="ltr">
              <motion.div 
                whileHover={{ rotate: 360, scale: 1.1 }}
                transition={{ duration: 0.8, type: "spring" }}
                className="w-12 h-12 bg-yellow-500 rounded-2xl flex items-center justify-center text-black text-sm font-black shadow-[0_0_30px_rgba(212,175,55,0.4)]"
              >
                IC
              </motion.div>
              <div className="flex flex-col text-left">
                <span className="text-xl font-bold tracking-tight text-white leading-none">IRANIAN CHURCH</span>
                <span className="text-[10px] tracking-[0.5em] text-yellow-500 font-light mt-1.5 uppercase opacity-80">Washington DC</span>
              </div>
            </div>
            
            <div className="flex gap-16 text-[10px] font-bold uppercase tracking-[0.4em] text-white/40" dir="ltr">
              <a href="#" className="hover:text-yellow-500 transition-colors relative group">
                Home
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-yellow-500 transition-all group-hover:w-full" />
              </a>
              <a href="#info" className="hover:text-yellow-500 transition-colors relative group">
                Services
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-yellow-500 transition-all group-hover:w-full" />
              </a>
              <a href="#concierge" className="hover:text-yellow-500 transition-colors relative group">
                AI Assistant
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-yellow-500 transition-all group-hover:w-full" />
              </a>
            </div>
          </div>
        </nav>

        <main>
          <Hero />
          
          {/* Spiritual Gallery Section */}
          <section className="py-40 bg-[#050505]">
            <div className="max-w-7xl mx-auto px-8">
              <motion.div 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="text-center mb-24"
              >
                <span className="text-yellow-500 text-xs font-bold uppercase tracking-[0.6em] mb-4 block">Visual Devotion</span>
                <h2 className="text-5xl font-bold gold-gradient mb-6">روحانیت در تصویر</h2>
                <div className="h-px w-20 bg-yellow-500/30 mx-auto" />
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                {galleryItems.map((item, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.2 }}
                    className="group relative h-[600px] rounded-[3rem] overflow-hidden border border-white/5"
                  >
                    <motion.div 
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 1.5 }}
                      className="absolute inset-0"
                    >
                      <img src={item.url} alt={item.title} className="w-full h-full object-cover filter brightness-50 group-hover:brightness-75 transition-all duration-700" />
                    </motion.div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
                    <div className="absolute bottom-12 left-10 right-10 text-right">
                      <h4 className="text-2xl font-bold mb-2 group-hover:text-yellow-500 transition-colors">{item.title}</h4>
                      <p className="text-white/50 font-light tracking-wide">{item.subtitle}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* Quote Section */}
          <section className="relative py-52 overflow-hidden">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1px] h-full bg-gradient-to-b from-yellow-500/30 via-white/10 to-transparent" />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 2 }}
              viewport={{ once: true }}
              className="text-center relative z-10 px-8"
            >
              <div className="flex justify-center gap-8 mb-16 opacity-30">
                <Heart size={30} className="text-yellow-500" />
                <Church size={30} className="text-white" />
                <Sparkles size={30} className="text-yellow-500" />
              </div>
              <h3 className="text-4xl md:text-6xl italic font-serif text-white/90 max-w-5xl mx-auto leading-tight mb-12">
                "زیرا جایی که دو یا سه نفر به نام من جمع شوند، آنجا در میان آنها هستم."
              </h3>
              <p className="text-yellow-500/60 font-light tracking-[0.5em] uppercase text-sm border-t border-white/5 inline-block pt-6">انجيل متى ۱۸:۲۰</p>
            </motion.div>
          </section>

          <InfoSection />
          
          {/* Animated Online Section */}
          <section className="py-40 px-8">
            <motion.div 
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.2 }}
              viewport={{ once: true }}
              className="max-w-7xl mx-auto glass-effect rounded-[5rem] p-24 relative overflow-hidden group border border-white/10"
            >
              <div className="absolute -top-40 -right-40 w-[600px] h-[600px] bg-yellow-500/5 rounded-full blur-[150px] pointer-events-none group-hover:bg-yellow-500/10 transition-all duration-1000" />
              <div className="relative z-10 flex flex-col md:flex-row items-center gap-24">
                <div className="flex-1 text-right">
                  <span className="text-yellow-500 text-[10px] font-bold uppercase tracking-[0.8em] mb-6 block">Global Presence</span>
                  <h2 className="text-5xl md:text-7xl font-bold mb-10 gold-gradient leading-tight">پیوستن به پرستش آنلاین</h2>
                  <p className="text-gray-400 text-2xl mb-14 leading-relaxed font-light opacity-80">
                    با وجود فاصله‌ها، قلب‌های ما در ایمان یکی است. هر یکشنبه، فضای روحانی کلیسا را در هر کجا که هستید تجربه کنید.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-8 justify-end items-center">
                    <div className="text-gray-500 text-sm font-mono tracking-[0.2em] order-2 sm:order-1" dir="ltr">
                      DIAL-IN: (518) 318-7878
                    </div>
                    <a 
                      href="https://join.freeconferencecall.com/iranianchristianchurchdc" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="order-1 sm:order-2 inline-flex items-center gap-4 text-black bg-white hover:bg-yellow-500 px-12 py-6 rounded-3xl font-black transition-all hover:shadow-[0_0_50px_rgba(255,255,255,0.3)] hover:scale-105 active:scale-95"
                    >
                      ورود به لایو استریم <ExternalLink size={24} />
                    </a>
                  </div>
                </div>
                <div className="w-full md:w-2/5 aspect-[3/4] rounded-[4rem] relative overflow-hidden border border-white/10 group-hover:border-yellow-500/30 transition-all">
                  <img src="https://images.unsplash.com/photo-1510519133417-2ad9c3002804?auto=format&fit=crop&q=80&w=1000" className="w-full h-full object-cover opacity-40 group-hover:scale-110 transition-transform duration-[3s]" alt="Online Church" />
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/40 backdrop-blur-[2px]">
                    <div className="w-24 h-24 bg-red-600 rounded-full flex items-center justify-center shadow-2xl animate-pulse">
                       <div className="w-4 h-4 bg-white rounded-full" />
                    </div>
                    <span className="mt-8 text-white font-black tracking-[0.3em] text-xl">SUNDAY LIVE</span>
                    <span className="text-white/40 text-sm mt-2" dir="ltr">1:00 PM EST</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </section>

          <Concierge />

          {/* Contact Section */}
          <section className="py-52 bg-white text-black relative overflow-hidden">
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'url(https://www.transparenttextures.com/patterns/natural-paper.png)' }} />
            <div className="max-w-7xl mx-auto px-10 relative z-10 text-center">
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="text-6xl md:text-8xl font-black mb-12 tracking-tighter">درهای ما باز است</h2>
                <p className="text-2xl mb-32 opacity-70 font-light max-w-4xl mx-auto leading-relaxed">
                  ما مشتاقانه منتظر هستیم تا با شما در Silver Spring دیدار کنیم. هر سوال یا نیاز روحانی که دارید، ما اینجا هستیم تا در کنار شما باشیم.
                </p>
              </motion.div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-24">
                <motion.div whileHover={{ y: -10 }} className="flex flex-col items-center">
                  <div className="w-24 h-24 bg-black/5 rounded-[2.5rem] flex items-center justify-center mb-10 border border-black/5 shadow-sm">
                    <MapPin className="text-yellow-600" size={36} />
                  </div>
                  <h4 className="text-2xl font-bold mb-5">مکان فیزیکی</h4>
                  <p className="opacity-60 text-xl leading-relaxed font-light" dir="ltr">10613 Georgia Ave<br/>Silver Spring, MD 20902</p>
                </motion.div>

                <motion.a whileHover={{ y: -10 }} href="tel:3016497086" className="flex flex-col items-center group">
                  <div className="w-24 h-24 bg-black/5 rounded-[2.5rem] flex items-center justify-center mb-10 border border-black/5 group-hover:bg-yellow-500 transition-all shadow-sm">
                    <Phone className="group-hover:text-black transition-colors text-yellow-600" size={36} />
                  </div>
                  <h4 className="text-2xl font-bold mb-5 group-hover:text-yellow-600 transition-colors">تماس مستقیم</h4>
                  <p className="opacity-60 text-xl font-mono tracking-wider" dir="ltr">+1 (301) 649-7086</p>
                </motion.a>

                <motion.a whileHover={{ y: -10 }} href="mailto:info@iranianchurchdc.com" className="flex flex-col items-center group">
                  <div className="w-24 h-24 bg-black/5 rounded-[2.5rem] flex items-center justify-center mb-10 border border-black/5 group-hover:bg-yellow-500 transition-all shadow-sm">
                    <Mail className="group-hover:text-black transition-colors text-yellow-600" size={36} />
                  </div>
                  <h4 className="text-2xl font-bold mb-5 group-hover:text-yellow-600 transition-colors">مکاتبه با ما</h4>
                  <p className="opacity-60 text-xl font-light" dir="ltr">info@iranianchurchdc.com</p>
                </motion.a>
              </div>
            </div>
          </section>
        </main>

        <footer className="py-32 px-10 border-t border-white/5 text-center text-gray-500 text-sm bg-[#050505]">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center justify-center gap-5 mb-14" dir="ltr">
               <motion.div 
                 animate={{ rotateY: 360 }}
                 transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                 className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center text-white text-[10px] font-black"
               >
                 IC
               </motion.div>
               <span className="text-white/90 font-bold uppercase tracking-[0.4em] text-lg">Iranian Church of Washington DC</span>
            </div>
            <p className="max-w-2xl mx-auto mb-16 opacity-40 leading-relaxed text-xl font-light">
              کلیسای ایرانیان واشنگتن، پناهگاهی برای روح‌های تشنه کلام خداست. 
              ما با ایمان، امید و محبت در کنار شما هستیم.
            </p>
            <div className="h-px w-60 bg-gradient-to-r from-transparent via-white/10 to-transparent mx-auto mb-16" />
            <p className="uppercase tracking-[0.6em] text-[10px] opacity-30">&copy; {new Date().getFullYear()} Iranian Church DC. Dedicated to His Glory.</p>
          </div>
        </footer>
      </div>
    </HashRouter>
  );
};

export default App;
