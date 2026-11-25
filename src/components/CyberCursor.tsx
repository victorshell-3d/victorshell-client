import { useEffect } from 'react';
import { playHoverSound, playClickSound } from '../utils/audio';

export const CyberCursor = () => {
  useEffect(() => {
    const cursor = document.getElementById('cyber-cursor');
    const glow = document.getElementById('cyber-cursor-glow');
    if (!cursor || !glow) return;

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let glowX = mouseX;
    let glowY = mouseY;
    let animationFrameId: number;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursor.style.left = `${mouseX}px`;
      cursor.style.top = `${mouseY}px`;
    };

    window.addEventListener('mousemove', onMouseMove);

    const animateCursor = () => {
      glowX += (mouseX - glowX) * 0.15;
      glowY += (mouseY - glowY) * 0.15;
      glow.style.left = `${glowX}px`;
      glow.style.top = `${glowY}px`;
      animationFrameId = requestAnimationFrame(animateCursor);
    };
    animateCursor();

    const interactiveSelectors = 'a, button, select, input, textarea, .service-card, .cyber-switch, .color-preset-btn, .teleport-btn';
    
    const handleMouseOver = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest(interactiveSelectors);
      if (target) {
        document.body.classList.add('cursor-hover');
        if (target.getAttribute('data-sound') === 'hover' || target.tagName === 'A' || target.tagName === 'BUTTON') {
          playHoverSound();
        }
      }
    };

    const handleMouseOut = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest(interactiveSelectors);
      if (target) {
        document.body.classList.remove('cursor-hover');
      }
    };

    const handleClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest(interactiveSelectors);
      if (target && target.getAttribute('data-sound') === 'click') {
        playClickSound();
      }
    };

    document.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('mouseout', handleMouseOut);
    document.addEventListener('click', handleClick);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      cancelAnimationFrame(animationFrameId);
      document.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseout', handleMouseOut);
      document.removeEventListener('click', handleClick);
    };
  }, []);

  return null;
};
