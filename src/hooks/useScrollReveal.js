import { useEffect, useRef } from 'react';

export const useScrollReveal = (options = {}) => {
  const ref = useRef(null);
  
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.classList.add('visible');
          }, i * 80);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, ...options });

    const elements = ref.current?.querySelectorAll('.reveal') || [];
    elements.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, [options]);

  return ref;
};

export default useScrollReveal;