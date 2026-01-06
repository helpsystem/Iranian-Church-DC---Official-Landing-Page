
import React, { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const Hero: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 150]);
  const opacity = useTransform(scrollY, [0, 400], [1, 0]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Particle[] = [];

    class Particle {
      x: number;
      y: number;
      size: number;
      speedX: number;
      speedY: number;
      opacity: number;
      color: string;

      constructor() {
        this.x = Math.random() * canvas!.width;
        this.y = Math.random() * canvas!.height;
        this.size = Math.random() * 2 + 0.5;
        this.speedX = (Math.random() - 0.5) * 0.1;
        this.speedY = -Math.random() * 0.4 - 0.1; 
        this.opacity = Math.random() * 0.4 + 0.1;
        this.color = Math.random() > 0.5 ? '212, 175, 55' : '255, 255, 255';
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        if (this.y < 0) {
          this.y = canvas!.height;
          this.x = Math.random() * canvas!.width;
        }
        if (this.x > canvas!.width) this.x = 0;
        else if (this.x < 0) this.x = canvas!.width;
      }

      draw() {
        if (!ctx) return;
        ctx.fillStyle = `rgba(${this.color}, ${this.opacity})`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        // Add a soft glow
        ctx.shadowBlur = 10;
        ctx.shadowColor = `rgba(${this.color}, ${this.opacity * 0.5})`;
      }
    }

    const init = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      particles = [];
      for (let i = 0; i < 100; i++) {
        particles.push(new Particle());
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.shadowBlur = 0;
      particles.forEach(p => {
        p.update();
        p.draw();
      });
      animationFrameId = requestAnimationFrame(animate);
    };

    init();
    animate();

    const handleResize = () => init();
    window.addEventListener('resize', handleResize);
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#050505]">
      {/* Cinematic Video Background - Slow moving ethereal light/clouds */}
      <div className="absolute inset-0 z-0 scale-110">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-30 grayscale contrast-125"
        >
          <source src="https://assets.mixkit.co/videos/preview/mixkit-ethereal-light-rays-shining-through-clouds-41443-large.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-transparent to-[#050505]" />
      </div>

      {/* Divine Light Beams (God Rays) */}
      <div className="absolute inset-0 z-1 pointer-events-none overflow-hidden">
        <motion.div
          animate={{ opacity: [0.1, 0.4, 0.1], rotate: [-20, -15, -20], x: [-20, 20, -20] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-[20%] left-1/4 w-[150px] h-[300%] bg-gradient-to-b from-yellow-500/30 via-yellow-500/5 to-transparent blur-[80px] origin-top"
        />
        <motion.div
          animate={{ opacity: [0.1, 0.3, 0.1], rotate: [15, 20, 15], x: [20, -20, 20] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute -top-[20%] right-1/4 w-[180px] h-[300%] bg-gradient-to-b from-white/20 via-white/5 to-transparent blur-[100px] origin-top"
        />
      </div>

      <div className="absolute inset-0 z-2 pointer-events-none">
        <canvas ref={canvasRef} className="absolute inset-0 opacity-60" />
      </div>

      {/* Main Content */}
      <motion.div style={{ y: y1, opacity }} className="relative z-10 text-center px-4 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 2.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 1.5 }}
            className="mb-12 inline-flex flex-col items-center gap-4"
          >
             <motion.div 
               animate={{ y: [0, -5, 0], opacity: [0.7, 1, 0.7] }}
               transition={{ duration: 4, repeat: Infinity }}
               className="text-yellow-500/60"
             >
               <svg width="40" height="60" viewBox="0 0 40 60" fill="currentColor">
                 <rect x="17" y="0" width="6" height="60" rx="3" />
                 <rect x="0" y="15" width="40" height="6" rx="3" />
               </svg>
             </motion.div>
             <span className="text-[10px] font-light tracking-[0.6em] uppercase text-white/50 border-t border-white/10 pt-4">A Holy Sanctuary in the DC Area</span>
          </motion.div>

          <h1 className="text-6xl md:text-[10rem] font-bold mb-12 tracking-tighter leading-none select-none">
            <span className="block text-white/95 filter drop-shadow-[0_0_30px_rgba(255,255,255,0.1)]">Iranian Church DC</span>
            <span className="gold-gradient block mt-4 filter drop-shadow-[0_0_60px_rgba(212,175,55,0.4)]">کلیسای ایرانیان واشنگتن</span>
          </h1>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 2 }}
            className="text-lg md:text-3xl text-gray-300 font-light max-w-4xl mx-auto leading-relaxed"
          >
            خوش آمدید به خانه‌ای برای ایمان، دعا و همبستگی فارسی‌زبانان.
            <br />
            <span className="text-white/40 italic font-serif text-xl mt-6 block tracking-widest">"Journeying Together in Christ's Infinite Love"</span>
          </motion.p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.2, duration: 1.2 }}
          className="mt-20 flex flex-col sm:flex-row gap-10 justify-center items-center"
        >
          <a href="#info" className="group relative px-14 py-6 bg-white text-black font-black rounded-full overflow-hidden transition-all hover:scale-110 active:scale-95 shadow-[0_0_50px_rgba(255,255,255,0.2)]">
            <span className="relative z-10 tracking-widest">اطلاعات جلسات</span>
            <div className="absolute inset-0 bg-yellow-500 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
          </a>
          <a href="#concierge" className="px-14 py-6 border border-white/20 rounded-full hover:bg-white/10 transition-all text-white backdrop-blur-xl group overflow-hidden">
            <span className="relative z-10 group-hover:text-yellow-500 transition-colors tracking-widest font-bold">دستیار هوشمند</span>
            <motion.div 
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"
            />
          </a>
        </motion.div>
      </motion.div>

      {/* Floating Interactive Orbs */}
      <motion.div
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.05, 0.15, 0.05],
          x: [0, 50, 0],
          y: [0, -30, 0]
        }}
        transition={{ duration: 20, repeat: Infinity }}
        className="absolute top-1/4 right-[10%] w-[400px] h-[400px] bg-yellow-500/20 rounded-full blur-[120px] pointer-events-none"
      />

      <div className="absolute bottom-16 left-1/2 -translate-x-1/2 flex flex-col items-center gap-6 opacity-30">
        <span className="text-[10px] tracking-[1em] uppercase font-light">Explore</span>
        <motion.div
          animate={{ y: [0, 15, 0], opacity: [0.2, 1, 0.2] }}
          transition={{ duration: 2.5, repeat: Infinity }}
          className="w-[1px] h-24 bg-gradient-to-b from-yellow-500 via-white to-transparent"
        />
      </div>
    </section>
  );
};

export default Hero;
