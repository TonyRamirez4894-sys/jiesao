import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const animatedSelector = [
  '.site-header',
  '.hero-kicker',
  '.hero-team-title',
  '.hero-product-title',
  '.hero-copy p',
  '.hero-actions',
  '.hero-motion',
  '.hero-bottom-rail > div',
  '.motion-english',
  '.motion-title',
  '.motion-copy',
  '.motion-card',
  '.motion-image',
].join(',');

export default function MotionDirector() {
  useGSAP(() => {
    if (typeof window === 'undefined') return undefined;
    if (import.meta.env.MODE === 'test') return undefined;

    gsap.config({ nullTargetWarn: false });

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) {
      gsap.set(animatedSelector, { autoAlpha: 1, clearProps: 'all' });
      return undefined;
    }

    const root = document.documentElement;
    root.classList.add('motion-enhanced');
    root.classList.add('motion-booting');

    const opening = gsap.timeline({
      defaults: {
        ease: 'expo.out',
        duration: 0.82,
      },
      onComplete: () => {
        root.classList.remove('motion-booting');
      },
    });

    opening
      .fromTo(
        '.site-header',
        { autoAlpha: 0, y: -34, scale: 0.96, filter: 'blur(12px)' },
        {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          filter: 'blur(0px)',
          duration: 0.6,
          clearProps: 'transform,opacity,visibility,filter',
        },
        0.06,
      )
      .fromTo(
        '.hero-kicker',
        { autoAlpha: 0, y: 34, clipPath: 'inset(0 0 100% 0)' },
        {
          autoAlpha: 1,
          y: 0,
          clipPath: 'inset(0 0 0% 0)',
          duration: 0.56,
          clearProps: 'transform,opacity,visibility,clipPath',
        },
        0.18,
      )
      .fromTo(
        '.hero-team-title',
        {
          autoAlpha: 0,
          x: -88,
          y: 22,
          scaleX: 0.62,
          skewX: -8,
          rotation: -1,
          clipPath: 'inset(0 100% 0 0)',
          transformOrigin: 'left center',
        },
        {
          autoAlpha: 1,
          x: 0,
          y: 0,
          scaleX: 0.94,
          skewX: 0,
          rotation: -1,
          clipPath: 'inset(0 0% 0 0)',
          duration: 0.78,
          clearProps: 'transform,opacity,visibility,clipPath',
        },
        0.28,
      )
      .fromTo(
        '.hero-product-title',
        {
          autoAlpha: 0,
          y: 92,
          scaleY: 0.78,
          clipPath: 'inset(0 0 100% 0)',
          transformOrigin: 'left bottom',
        },
        {
          autoAlpha: 1,
          y: 0,
          scaleY: 1,
          clipPath: 'inset(0 0 0% 0)',
          duration: 0.66,
          stagger: 0.06,
          clearProps: 'transform,opacity,visibility,clipPath',
        },
        0.48,
      )
      .fromTo(
        '.hero-copy p',
        { autoAlpha: 0, y: 42, clipPath: 'inset(0 0 100% 0)' },
        {
          autoAlpha: 1,
          y: 0,
          clipPath: 'inset(0 0 0% 0)',
          duration: 0.58,
          clearProps: 'transform,opacity,visibility,clipPath',
        },
        0.72,
      )
      .fromTo(
        '.hero-actions',
        { autoAlpha: 0, y: 36, scale: 0.94 },
        {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          duration: 0.5,
          clearProps: 'transform,opacity,visibility',
        },
        0.86,
      )
      .fromTo(
        '.hero-motion',
        {
          autoAlpha: 0,
          x: 130,
          y: 26,
          scale: 0.94,
          clipPath: 'inset(0 0 0 100%)',
          transformOrigin: 'right center',
        },
        {
          autoAlpha: 1,
          x: 0,
          y: 0,
          scale: 1,
          clipPath: 'inset(0 0 0 0%)',
          duration: 0.82,
          clearProps: 'transform,opacity,visibility,clipPath',
        },
        0.42,
      )
      .fromTo(
        '.hero-bottom-rail > div',
        {
          autoAlpha: 0,
          y: 78,
          scale: 0.92,
          clipPath: 'inset(36% 0 0 0)',
          transformOrigin: 'center bottom',
        },
        {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          clipPath: 'inset(0% 0 0 0)',
          stagger: 0.055,
          duration: 0.48,
          clearProps: 'transform,opacity,visibility,clipPath',
        },
        0.82,
      );

    const sections = gsap.utils.toArray('.motion-section');
    sections.forEach((section) => {
      const english = section.querySelector('.motion-english');
      const title = section.querySelector('.motion-title');
      const copy = section.querySelectorAll('.motion-copy, .intro-text p, .fact-row');
      const images = section.querySelectorAll('.motion-image');
      const cards = section.querySelectorAll('.motion-card');

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top 76%',
          once: true,
        },
        defaults: {
          ease: 'power4.out',
        },
      });

      if (english) {
        timeline.fromTo(
          english,
          {
            autoAlpha: 0,
            xPercent: -24,
            scaleX: 0.56,
            skewX: -10,
            clipPath: 'inset(0 100% 0 0)',
            transformOrigin: 'left center',
          },
          {
            autoAlpha: 1,
            xPercent: 0,
            scaleX: 1,
            skewX: 0,
            clipPath: 'inset(0 0% 0 0)',
            duration: 0.62,
            clearProps: 'transform,opacity,visibility,clipPath',
          },
        );
      }

      if (title) {
        timeline.fromTo(
          title,
          {
            autoAlpha: 0,
            y: 88,
            scaleY: 0.76,
            clipPath: 'inset(0 0 100% 0)',
            transformOrigin: 'left bottom',
          },
          {
            autoAlpha: 1,
            y: 0,
            scaleY: 1,
            clipPath: 'inset(0 0 0% 0)',
            duration: 0.54,
            clearProps: 'transform,opacity,visibility,clipPath',
          },
          english ? '-=0.34' : 0,
        );
      }

      if (copy.length) {
        timeline.fromTo(
          copy,
          { autoAlpha: 0, y: 42, clipPath: 'inset(0 0 100% 0)' },
          {
            autoAlpha: 1,
            y: 0,
            clipPath: 'inset(0 0 0% 0)',
            duration: 0.42,
            stagger: 0.04,
            clearProps: 'transform,opacity,visibility,clipPath',
          },
          '-=0.24',
        );
      }

      if (images.length) {
        timeline.fromTo(
          images,
          {
            autoAlpha: 0,
            y: 72,
            scale: 0.96,
            clipPath: 'inset(0 0 100% 0)',
            transformOrigin: 'center bottom',
          },
          {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            clipPath: 'inset(0 0 0% 0)',
            duration: 0.46,
            stagger: 0.025,
            clearProps: 'transform,opacity,visibility,clipPath',
          },
          0.36,
        );

        images.forEach((image) => {
          const img = image.querySelector('img');
          if (!img) return;

          gsap.fromTo(
            img,
            { yPercent: -5, scale: 1.08 },
            {
              yPercent: 5,
              scale: 1.04,
              ease: 'none',
              scrollTrigger: {
                trigger: image,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1.2,
              },
            },
          );
        });
      }

      if (cards.length) {
        timeline.fromTo(
          cards,
          {
            autoAlpha: 0,
            y: 96,
            scale: 0.94,
            rotationX: -8,
            clipPath: 'inset(18% 0 0 0)',
            transformOrigin: 'center bottom',
          },
          {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            rotationX: 0,
            clipPath: 'inset(0% 0 0 0)',
            duration: 0.36,
            stagger: {
              each: 0.025,
              from: 'start',
            },
            clearProps: 'transform,opacity,visibility,clipPath',
          },
          0.42,
        );
      }
    });

    ScrollTrigger.refresh();

    return () => {
      root.classList.remove('motion-enhanced');
      root.classList.remove('motion-booting');
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return null;
}
