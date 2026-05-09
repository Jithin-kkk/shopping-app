import { useState, useEffect } from 'react';
import { useMotionValue, useSpring } from 'framer-motion';

export type CursorVariant = 'default' | 'pointer' | 'text' | 'hidden';

export function useCursor() {
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const [variant, setVariant] = useState<CursorVariant>('default');
  const [cursorText, setCursorText] = useState('');

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Smooth spring physics configuration
  const springConfig = { damping: 25, stiffness: 400, mass: 0.5 };
  
  const smoothMouseX = useSpring(mouseX, springConfig);
  const smoothMouseY = useSpring(mouseY, springConfig);

  // Outer ring uses a slightly slower spring for a trailing effect
  const trailingSpringConfig = { damping: 30, stiffness: 200, mass: 0.8 };
  const smoothTrailingX = useSpring(mouseX, trailingSpringConfig);
  const smoothTrailingY = useSpring(mouseY, trailingSpringConfig);

  useEffect(() => {
    // Check if the device is a touch device
    const checkTouch = () => {
      const isTouch = window.matchMedia('(hover: none) and (pointer: coarse)').matches;
      setIsTouchDevice(isTouch);
    };
    
    checkTouch();
    window.addEventListener('resize', checkTouch);

    if (isTouchDevice) return;

    const manageMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      
      // Check for specific data-cursor attributes
      const cursorTarget = target.closest('[data-cursor]');
      
      if (cursorTarget) {
        const type = cursorTarget.getAttribute('data-cursor');
        const text = cursorTarget.getAttribute('data-cursor-text');
        
        if (type === 'text' || text) {
          setVariant('text');
          setCursorText(text || '');
        } else {
          setVariant('pointer');
          setCursorText('');
        }
      } else if (
        target.tagName.toLowerCase() === 'button' ||
        target.tagName.toLowerCase() === 'a' ||
        target.closest('button') ||
        target.closest('a')
      ) {
        setVariant('pointer');
        setCursorText('');
      } else {
        setVariant('default');
        setCursorText('');
      }
    };

    const handleMouseLeave = () => {
      setVariant('hidden');
    };

    const handleMouseEnter = () => {
      setVariant('default');
    };

    window.addEventListener('mousemove', manageMouseMove);
    window.addEventListener('mouseover', handleMouseOver);
    document.body.addEventListener('mouseleave', handleMouseLeave);
    document.body.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      window.removeEventListener('resize', checkTouch);
      window.removeEventListener('mousemove', manageMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
      document.body.removeEventListener('mouseleave', handleMouseLeave);
      document.body.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [isTouchDevice, mouseX, mouseY]);

  return {
    isTouchDevice,
    variant,
    cursorText,
    mouseX: smoothMouseX,
    mouseY: smoothMouseY,
    trailingX: smoothTrailingX,
    trailingY: smoothTrailingY
  };
}
