import { motion, AnimatePresence } from 'framer-motion';
import { useCursor } from '../../hooks/useCursor';
import { useEffect, useState } from 'react';

export default function CustomCursor() {
  const { isTouchDevice, variant, cursorText, mouseX, mouseY, trailingX, trailingY } = useCursor();
  const [isClicked, setIsClicked] = useState(false);

  useEffect(() => {
    const handleMouseDown = () => setIsClicked(true);
    const handleMouseUp = () => setIsClicked(false);

    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);

    return () => {
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, []);

  if (isTouchDevice) return null;

  const variants = {
    default: {
      height: 12,
      width: 12,
      opacity: 1,
      backgroundColor: 'rgba(255, 255, 255, 1)',
      mixBlendMode: 'difference' as any,
    },
    pointer: {
      height: 48,
      width: 48,
      opacity: 1,
      backgroundColor: 'rgba(255, 255, 255, 0.1)',
      mixBlendMode: 'normal' as any,
      backdropFilter: 'blur(4px)',
    },
    text: {
      height: 64,
      width: 64,
      opacity: 1,
      backgroundColor: 'rgba(255, 255, 255, 0.9)',
      mixBlendMode: 'normal' as any,
      color: '#000',
    },
    hidden: {
      opacity: 0,
      scale: 0,
    }
  };

  const trailingVariants = {
    default: {
      height: 40,
      width: 40,
      opacity: 0.3,
      border: '1px solid rgba(255, 255, 255, 0.5)',
      scale: isClicked ? 0.8 : 1,
    },
    pointer: {
      height: 0,
      width: 0,
      opacity: 0,
    },
    text: {
      height: 0,
      width: 0,
      opacity: 0,
    },
    hidden: {
      opacity: 0,
    }
  };

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden">
      {/* Outer Trailing Ring */}
      <motion.div
        className="absolute left-0 top-0 flex items-center justify-center rounded-full"
        style={{
          x: trailingX,
          y: trailingY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        variants={trailingVariants}
        animate={variant}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      />

      {/* Inner Main Cursor */}
      <motion.div
        className="absolute left-0 top-0 flex items-center justify-center rounded-full shadow-[0_0_20px_rgba(255,255,255,0.4)]"
        style={{
          x: mouseX,
          y: mouseY,
          translateX: '-50%',
          translateY: '-50%',
          scale: isClicked && variant === 'default' ? 0.8 : 1,
        }}
        variants={variants}
        animate={variant}
        transition={{ type: 'spring', stiffness: 500, damping: 28 }}
      >
        <AnimatePresence>
          {variant === 'text' && cursorText && (
            <motion.span
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
              className="text-[10px] font-bold uppercase tracking-widest text-[#020617]"
            >
              {cursorText}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
