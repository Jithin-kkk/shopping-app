import { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Volume2, VolumeX } from 'lucide-react';
import MagneticButton from './MagneticButton';

interface VideoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const overlayTexts = [
  "Designed for the Future",
  "Luxury Meets Technology",
  "Premium Shopping Experience",
  "Smart Lifestyle Collection"
];

export default function VideoModal({ isOpen, onClose }: VideoModalProps) {
  const [isMuted, setIsMuted] = useState(true);
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
      // Reset text index when closed
      setTimeout(() => setCurrentTextIndex(0), 500);
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  // Handle ESC key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Cycle text overlays
  useEffect(() => {
    let interval: number;
    if (isOpen) {
      interval = window.setInterval(() => {
        setCurrentTextIndex((prev) => (prev + 1) % overlayTexts.length);
      }, 4000); // Change text every 4 seconds
    }
    return () => clearInterval(interval);
  }, [isOpen]);

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center">
          {/* Dark Glassmorphism Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: 'easeInOut' }}
            className="absolute inset-0 bg-[#020617]/90 backdrop-blur-2xl"
            onClick={onClose}
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="relative w-full max-w-6xl overflow-hidden rounded-[32px] sm:rounded-[48px] border border-white/10 bg-black shadow-2xl mx-4 aspect-video"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <div className="absolute right-6 top-6 z-50">
              <MagneticButton>
                <button
                  onClick={onClose}
                  className="flex h-12 w-12 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-md transition-colors hover:bg-white/20"
                >
                  <X className="h-5 w-5" />
                </button>
              </MagneticButton>
            </div>

            {/* Video Player */}
            <div className="relative h-full w-full">
              <video
                ref={videoRef}
                autoPlay
                loop
                muted={isMuted}
                playsInline
                className="h-full w-full object-cover"
                poster="https://images.unsplash.com/photo-1618220179428-22790b461013?q=80&w=2727&auto=format&fit=crop"
              >
                {/* High quality fashion/tech abstract stock video URL */}
                <source src="https://cdn.pixabay.com/video/2023/10/22/186001-876805825_large.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>

              {/* Cinematic Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />

              {/* Animated Text Overlays */}
              <div className="absolute inset-x-0 bottom-12 flex flex-col items-center justify-center px-4 pointer-events-none">
                <AnimatePresence mode="wait">
                  <motion.h2
                    key={currentTextIndex}
                    initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, y: -20, filter: 'blur(10px)' }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                    className="text-center text-3xl font-light tracking-widest text-white sm:text-5xl md:text-6xl logo-glow"
                  >
                    {overlayTexts[currentTextIndex]}
                  </motion.h2>
                </AnimatePresence>
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 1, delay: 0.5 }}
                  className="mt-6 h-px w-24 bg-white/50"
                />
              </div>

              {/* Audio Control */}
              <div className="absolute bottom-6 right-6 z-50">
                <MagneticButton>
                  <button
                    onClick={toggleMute}
                    className="flex h-12 w-12 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-md transition-colors hover:bg-white/20"
                  >
                    {isMuted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
                  </button>
                </MagneticButton>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
