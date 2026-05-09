import { useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Play } from 'lucide-react';
import MagneticButton from '../ui/MagneticButton';
import { Link } from 'react-router-dom';
import VideoModal from '../ui/VideoModal';

export default function HeroSection() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 1000], [0, 200]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);
  
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);

  return (
    <>
      <section className="relative h-screen w-full overflow-hidden">
        {/* Background Video */}
        <div className="absolute inset-0 z-0">
          <video
            autoPlay
            muted
            loop
            playsInline
            className="h-full w-full object-cover"
            poster="https://images.unsplash.com/photo-1618220179428-22790b461013?q=80&w=2727&auto=format&fit=crop"
          >
            {/* Using a high-quality abstract/luxury fashion placeholder video */}
            <source src="https://cdn.pixabay.com/video/2020/05/25/40140-424846430_large.mp4" type="video/mp4" />
          </video>
          {/* Dark Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-[#020617]/50 to-[#020617]/80" />
        </div>

        {/* Content */}
        <motion.div 
          style={{ y: y1, opacity }}
          className="relative z-10 flex h-full flex-col items-center justify-center px-4 text-center sm:px-6 lg:px-8"
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }}
          >
            <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm uppercase tracking-[0.3em] text-violet-200 backdrop-blur-md">
              The Future of Retail
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: 'easeOut', delay: 0.4 }}
            className="mt-8 max-w-5xl text-5xl font-light tracking-tight text-white sm:text-7xl lg:text-8xl"
          >
            Curated Luxury <br />
            <span className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-sky-400 logo-glow">
              Redefined.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: 'easeOut', delay: 0.6 }}
            className="mt-8 max-w-2xl text-lg font-light leading-relaxed text-slate-300 sm:text-xl"
          >
            Experience intelligent shopping tailored to your aesthetics. Premium design, fast checkout, and Apple-level fluidity.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: 'easeOut', delay: 0.8 }}
            className="mt-12 flex flex-col items-center gap-6 sm:flex-row"
          >
            <MagneticButton>
              <Link
                to="/products"
                className="group relative flex items-center justify-center gap-3 rounded-full bg-white px-8 py-4 font-semibold text-slate-950 transition hover:bg-slate-200"
              >
                Explore Collection
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Link>
            </MagneticButton>
            
            <MagneticButton>
              <button 
                onClick={() => setIsVideoModalOpen(true)}
                className="group flex items-center justify-center gap-3 rounded-full border border-white/10 bg-white/5 px-8 py-4 font-semibold text-white backdrop-blur-md transition hover:bg-white/10"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/20">
                  <Play className="h-3 w-3 fill-white" />
                </span>
                Watch Film
              </button>
            </MagneticButton>
          </motion.div>
        </motion.div>
      </section>

      <VideoModal 
        isOpen={isVideoModalOpen} 
        onClose={() => setIsVideoModalOpen(false)} 
      />
    </>
  );
}
