import { useEffect, useState } from 'react';

export function useMouse() {
  const [mouse, setMouse] = useState({
    x: 0,
    y: 0,
    normalizedX: 0,
    normalizedY: 0,
  });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      setMouse({
        x: e.clientX,
        y: e.clientY,
        normalizedX: (e.clientX / innerWidth) - 0.5,
        normalizedY: (e.clientY / innerHeight) - 0.5,
      });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return mouse;
}
