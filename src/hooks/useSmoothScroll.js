import { useCallback } from 'react';

export const useSmoothScroll = () => {
  const scrollToSection = useCallback((e, sectionId) => {
    e.preventDefault();
    const element = document.querySelector(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  return scrollToSection;
};

export default useSmoothScroll;