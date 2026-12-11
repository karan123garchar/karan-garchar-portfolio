import { useEffect, useState } from 'react';

export function useActiveSection(sectionIds) {
  const [activeId, setActiveId] = useState(sectionIds[0] ?? 'home');

  useEffect(() => {
    const observers = [];
    const visibleRatios = new Map();

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            visibleRatios.set(id, entry.isIntersecting ? entry.intersectionRatio : 0);
          });

          let bestId = activeId;
          let bestRatio = 0;
          visibleRatios.forEach((ratio, key) => {
            if (ratio > bestRatio) {
              bestRatio = ratio;
              bestId = key;
            }
          });

          if (bestRatio > 0) {
            setActiveId(bestId);
          }
        },
        {
          rootMargin: '-25% 0px -45% 0px',
          threshold: [0, 0.15, 0.35, 0.6],
        }
      );

      observer.observe(el);
      observers.push(observer);
    });

    return () => {
      observers.forEach((obs) => obs.disconnect());
    };
  }, [sectionIds]);

  return activeId;
}
