import React, { useEffect, useState, useRef } from 'react';

interface LetterRevealHeadlineProps {
  text?: string;
  className?: string;
  staggerMs?: number;
  durationMs?: number;
  initialDelayMs?: number;
}

export const LetterRevealHeadline: React.FC<LetterRevealHeadlineProps> = ({
  text = 'Crafting scalable web applications & high-performance digital systems.',
  className = '',
  staggerMs = 28,
  durationMs = 900,
  initialDelayMs = 120,
}) => {
  const [hasStarted, setHasStarted] = useState(false);
  const containerRef = useRef<HTMLHeadingElement>(null);
  const isVisibleRef = useRef(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setHasStarted(true);
      return;
    }

    let debounceTimer: any = null;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.15) {
            if (!isVisibleRef.current) {
              isVisibleRef.current = true;
              clearTimeout(debounceTimer);
              debounceTimer = setTimeout(() => {
                setHasStarted(true);
              }, 60);
            }
          } else if (!entry.isIntersecting || entry.intersectionRatio < 0.05) {
            if (isVisibleRef.current) {
              isVisibleRef.current = false;
              clearTimeout(debounceTimer);
              setHasStarted(false);
            }
          }
        });
      },
      {
        threshold: [0, 0.15, 0.5],
        rootMargin: '-20px 0px -20px 0px',
      }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      observer.disconnect();
      clearTimeout(debounceTimer);
    };
  }, []);

  const words = text.split(' ');
  let globalCharIndex = 0;

  return (
    <h1
      ref={containerRef}
      className={`font-display font-medium tracking-tight text-[#f5efe6] leading-[1.02] text-balance ${className}`}
      aria-label={text}
    >
      <span className="sr-only">{text}</span>

      <span aria-hidden="true" className="inline">
        {words.map((word, wordIdx) => {
          const chars = word.split('');
          const isAmpersand = word === '&';
          const isItalicAccent = word === 'scalable' || word === 'digital';

          return (
            <span
              key={`word-${wordIdx}`}
              className={`inline-block whitespace-nowrap align-top mr-[0.22em] last:mr-0 ${
                isItalicAccent ? 'italic font-normal' : ''
              }`}
            >
              {chars.map((char, charIdx) => {
                const currentIndex = globalCharIndex++;
                const delay = hasStarted ? initialDelayMs + currentIndex * staggerMs : 0;

                return (
                  <span
                    key={`char-${wordIdx}-${charIdx}`}
                    className="inline-block pt-[0.06em] pb-[0.18em] -mt-[0.06em] -mb-[0.18em] align-top overflow-visible"
                  >
                    <span
                      className={`inline-block will-change-transform select-none ${
                        isAmpersand
                          ? 'text-[#e09132] italic font-normal'
                          : isItalicAccent
                          ? 'text-[#f0b351]'
                          : 'text-[#f5efe6]'
                      }`}
                      style={{
                        transitionProperty: 'transform, opacity, filter',
                        transitionDuration: hasStarted ? `${durationMs}ms` : '220ms',
                        transitionTimingFunction: 'cubic-bezier(0.19, 1, 0.22, 1)',
                        transitionDelay: `${delay}ms`,
                        transformOrigin: 'bottom left',
                        transform: hasStarted
                          ? 'translate3d(0, 0, 0) rotate(0deg) scale(1)'
                          : 'translate3d(-18px, 10px, 0) rotate(-2deg) scale(0.96)',
                        opacity: hasStarted ? 1 : 0,
                        filter: hasStarted ? 'blur(0px)' : 'blur(5px)',
                      }}
                    >
                      {char}
                    </span>
                  </span>
                );
              })}
            </span>
          );
        })}
      </span>
    </h1>
  );
};
