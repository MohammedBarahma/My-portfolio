import { useEffect, useRef, useState } from 'react';

export function useInView<T extends HTMLElement = HTMLDivElement>(threshold = 0.01) {
  const ref = useRef<T | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const checkRect = () => {
      const rect = node.getBoundingClientRect();
      return rect.top <= window.innerHeight + 120 && rect.bottom >= -120;
    };

    if (typeof IntersectionObserver === 'undefined' || checkRect()) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting || checkRect()) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold, rootMargin: '120px 0px 120px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, isVisible };
}
