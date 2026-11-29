import { Box } from '@mui/material';
import { Suspense, useEffect, useRef, useState, type ComponentType } from 'react';
import { SECTIONS, type SectionId } from '@/config/sections';
import { scrollToSection } from '@/utils/scroll';

const reservedHeights: Record<SectionId, { xs: number; md: number }> = {
  home: { xs: 720, md: 780 },
  services: { xs: 980, md: 780 },
  testimonials: { xs: 760, md: 680 },
  faq: { xs: 900, md: 850 },
  contact: { xs: 540, md: 470 },
};

function shouldLoadForHash(id: SectionId) {
  const targetIndex = SECTIONS.findIndex(
    ({ id: sectionId }) => `#${sectionId}` === window.location.hash,
  );
  const sectionIndex = SECTIONS.findIndex((section) => section.id === id);
  return targetIndex >= 0 && sectionIndex <= targetIndex;
}

type DeferredSectionProps = {
  id: SectionId;
  Component: ComponentType;
};

export function DeferredSection({ id, Component }: DeferredSectionProps) {
  const [ready, setReady] = useState(() => {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return true;
    return shouldLoadForHash(id);
  });
  const placeholderRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!shouldLoadForHash(id)) return;
    const frame = window.requestAnimationFrame(() => setReady(true));
    return () => window.cancelAnimationFrame(frame);
  }, [id]);

  useEffect(() => {
    const placeholder = placeholderRef.current;
    if (!placeholder || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) setReady(true);
      },
      { rootMargin: '320px 0px' },
    );
    observer.observe(placeholder);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const requestSection = (event: Event) => {
      if (event instanceof CustomEvent && event.detail === id) setReady(true);
    };
    window.addEventListener('site:load-section', requestSection);
    return () => window.removeEventListener('site:load-section', requestSection);
  }, [id]);

  const minHeight = reservedHeights[id];
  return (
    <div ref={placeholderRef}>
      {ready ? (
        <Suspense
          fallback={
            <Box aria-busy="true" sx={{ minHeight: { xs: minHeight.xs, md: minHeight.md } }} />
          }
        >
          <>
            <Component />
            <ScrollToRequestedSection id={id} />
          </>
        </Suspense>
      ) : (
        <Box aria-hidden="true" sx={{ minHeight: { xs: minHeight.xs, md: minHeight.md } }} />
      )}
    </div>
  );
}

function ScrollToRequestedSection({ id }: { id: SectionId }) {
  useEffect(() => {
    if (window.location.hash !== `#${id}`) return;

    const sectionIndex = SECTIONS.findIndex((section) => section.id === id);
    const precedingIds = SECTIONS.slice(0, sectionIndex).map((section) => section.id);
    let frame = 0;
    const fallback = window.setTimeout(() => scrollToSection(id), 3000);
    const scrollWhenReady = () => {
      if (precedingIds.every((sectionId) => document.getElementById(sectionId))) {
        window.clearTimeout(fallback);
        scrollToSection(id);
        return;
      }
      frame = window.requestAnimationFrame(scrollWhenReady);
    };

    frame = window.requestAnimationFrame(scrollWhenReady);
    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(fallback);
    };
  }, [id]);
  return null;
}
