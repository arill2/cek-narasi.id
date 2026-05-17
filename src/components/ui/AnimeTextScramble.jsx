import { useEffect, useRef } from 'react';
import anime from 'animejs';

const CHARS = '!<>-_\\/[]{}—=+*^?#@$%&';

export default function AnimeTextScramble({
  text,
  className = '',
  delay = 0,
  letterDelay = 80,    // ms gap between each letter starting to resolve
  scrambleDuration = 400, // how long each letter scrambles before resolving
}) {
  const containerRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Build a span per character (preserve spaces)
    containerRef.current.innerHTML = '';
    const letters = text.split('').map((char) => {
      const span = document.createElement('span');
      span.className = 'inline-block';
      // Spaces get a fixed width so layout doesn't collapse
      span.style.minWidth = char === ' ' ? '0.4em' : '';
      span.textContent = char === ' ' ? '\u00A0' : CHARS[Math.floor(Math.random() * CHARS.length)];
      span.style.opacity = '0';
      span.style.color = '#D4FF33'; // start as neon
      span.dataset.original = char === ' ' ? '\u00A0' : char;
      containerRef.current.appendChild(span);
      return span;
    });

    // Animate each letter sequentially with its own mini-timeline
    letters.forEach((span, i) => {
      const startTime = delay + i * letterDelay;
      let scrambleInterval = null;
      let resolved = false;

      // 1. Fade in the scrambled character
      anime({
        targets: span,
        opacity: [0, 1],
        duration: 120,
        delay: startTime,
        easing: 'easeOutQuad',
        begin: () => {
          // Start scrambling this letter rapidly
          scrambleInterval = setInterval(() => {
            if (!resolved) {
              span.textContent = CHARS[Math.floor(Math.random() * CHARS.length)];
              span.style.color = '#D4FF33';
            }
          }, 40);
        },
      });

      // 2. After scramble duration, lock to the correct character with a color snap
      anime({
        targets: span,
        delay: startTime + scrambleDuration,
        duration: 80,
        easing: 'easeOutExpo',
        // Animate a dummy property so we can use the complete callback with timing
        opacity: 1,
        complete: () => {
          resolved = true;
          clearInterval(scrambleInterval);
          span.textContent = span.dataset.original;

          // Snap from neon → white with a quick fade
          anime({
            targets: span,
            color: ['#D4FF33', '#FFFFFF'],
            duration: 300,
            easing: 'easeOutQuad',
          });
        },
      });
    });

    return () => {
      // Cleanup: resolve all letters immediately on unmount
      letters.forEach((span) => {
        span.textContent = span.dataset.original;
        span.style.color = '';
        span.style.opacity = '1';
      });
    };
  }, [text, delay, letterDelay, scrambleDuration]);

  return <span ref={containerRef} className={className} aria-label={text} />;
}
