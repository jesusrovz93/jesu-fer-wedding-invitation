import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

let lenisInstance;

const initLenis = () => {
  const lenis = new Lenis({
    duration: 1,
    smoothWheel: true,
    syncTouch: true,
    touchMultiplier: 1,
    wheelMultiplier: 0.94,
  });

  lenis.on('scroll', ScrollTrigger.update);

  const raf = (time) => {
    lenis.raf(time);
    requestAnimationFrame(raf);
  };

  requestAnimationFrame(raf);

  lenis.stop();
  return lenis;
};

export const setScrollLocked = (locked) => {
  document.documentElement.style.overflow = locked ? 'hidden' : '';
  document.body.style.overflow = locked ? 'hidden' : '';

  if (!lenisInstance) {
    return;
  }

  if (locked) {
    lenisInstance.stop();
  } else {
    lenisInstance.start();
  }
};

export const playHeroRevealSequence = (root = document) => {
  const hero = root.querySelector('.hero__content');

  if (!hero) {
    return;
  }

  const targets = [
    hero.querySelector('.hero__kicker'),
    hero.querySelector('h1'),
    hero.querySelector('.hero__divider'),
    hero.querySelector('.hero__date'),
    hero.querySelector('.hero__meta'),
    hero.querySelector('.hero__copy'),
    hero.querySelector('.hero__actions'),
    root.querySelector('.hero__scroll'),
    root.querySelector('.top-navbar'),
  ].filter(Boolean);

  gsap.set(targets, { autoAlpha: 0, y: 18 });
  gsap.set(hero, { autoAlpha: 1 });

  const timeline = gsap.timeline();
  timeline
    .to(hero.querySelector('.hero__kicker'), { autoAlpha: 1, y: 0, duration: 1.1, ease: 'power3.out' })
    .to(hero.querySelector('h1'), { autoAlpha: 1, y: 0, duration: 1.3, ease: 'power3.out' }, '-=0.85')
    .to(hero.querySelector('.hero__divider'), { autoAlpha: 1, scaleX: 1, y: 0, duration: 0.9, ease: 'power3.out' }, '-=0.7')
    .to(hero.querySelector('.hero__date'), { autoAlpha: 1, y: 0, duration: 1.1, ease: 'power3.out' }, '-=0.45')
    .to(hero.querySelector('.hero__meta'), { autoAlpha: 1, y: 0, duration: 1, ease: 'power3.out' }, '-=0.72')
    .to(hero.querySelector('.hero__copy'), { autoAlpha: 1, y: 0, duration: 1, ease: 'power3.out' }, '-=0.74')
    .to(hero.querySelector('.hero__actions'), { autoAlpha: 1, y: 0, duration: 0.95, ease: 'power3.out' }, '-=0.72')
    .to(root.querySelector('.hero__scroll'), { autoAlpha: 0.45, y: 0, duration: 1, ease: 'power2.out' }, '-=0.6')
    .to(root.querySelector('.top-navbar'), { autoAlpha: 1, y: 0, duration: 0.8, ease: 'power2.out' }, '<');
};

export const runEnvelopeIntroSequence = ({
  overlay,
  seal,
  sparkleLayer,
  flap,
  glow,
  flash,
}) =>
  new Promise((resolve) => {
    const sparkleTarget = sparkleLayer || overlay?.querySelector('.intro-envelope__sparkles');
    const trailParticles = Array.from(
      seal?.querySelectorAll('.intro-envelope__trail-particle') ?? [],
    );
    const timeline = gsap.timeline({
      onComplete: resolve,
    });

    gsap.set([glow, flash], { autoAlpha: 0 });
    gsap.set(trailParticles, {
      autoAlpha: 0,
      x: 0,
      y: 0,
      scale: 0.16,
      rotation: 0,
    });

    timeline
      .to(seal, {
        scale: 1.04,
        duration: 0.24,
        ease: 'power2.out',
      })
      .to(
        sparkleTarget,
        {
          scale: 1.03,
          duration: 0.34,
          ease: 'power2.out',
        },
        0,
      )
      .to(
        seal,
        {
          scale: 0,
          rotation: 24,
          autoAlpha: 0,
          duration: 0.58,
          ease: 'power3.in',
        },
        '-=0.25',
      )
      .to(
        glow,
        {
          autoAlpha: 1,
          scale: 1.08,
          duration: 0.8,
          ease: 'power2.out',
        },
        '-=0.22',
      )
      .to(
        flap,
        {
          scaleY: 0,
          transformOrigin: 'top center',
          duration: 0.82,
          ease: 'power3.inOut',
        },
        '-=0.4',
      )
      .to(
        flash,
        {
          autoAlpha: 1,
          duration: 0.85,
          ease: 'power2.out',
        },
        '-=0.58',
      )
      .to(
        overlay,
        {
          autoAlpha: 0,
          duration: 0.5,
          ease: 'power2.inOut',
        },
        '-=0.1',
      );

    trailParticles.forEach((particle, index) => {
      const duration = Number(particle.dataset.duration) || 1.2;
      const delay = Number(particle.dataset.delay) || index * 0.03;
      const alpha = Number(particle.dataset.alpha) || 0.35;
      const endX = Number(particle.dataset.endX) || 0;
      const endY = Number(particle.dataset.endY) || -72;
      const rotate = Number(particle.dataset.rotate) || 8;

      timeline
        .to(
          particle,
          {
            autoAlpha: alpha,
            x: endX * 0.52,
            y: endY * 0.48,
            scale: 1,
            rotation: rotate * 0.4,
            duration: duration * 0.34,
            ease: 'power2.out',
          },
          0.08 + delay,
        )
        .to(
          particle,
          {
            autoAlpha: 0,
            x: endX,
            y: endY,
            scale: 0.42,
            rotation: rotate,
            duration: duration * 0.66,
            ease: 'power1.in',
          },
          0.08 + delay + duration * 0.24,
        );
    });
  });

const initScrollAnimations = () => {
  const animated = document.querySelectorAll('[data-animate="fade-up"]');

  animated.forEach((element) => {
    gsap.fromTo(
      element,
      { autoAlpha: 0, y: 34 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.9,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: element,
          start: 'top 86%',
          once: true,
        },
      },
    );
  });
};

const initParallax = () => {
  if (window.matchMedia('(max-width: 767px)').matches) {
    return;
  }

  const parallaxTargets = document.querySelectorAll(
    '.hero__visual-frame img, .countdown__photo img',
  );

  parallaxTargets.forEach((element) => {
    gsap.fromTo(
      element,
      { yPercent: -4 },
      {
        yPercent: 4,
        ease: 'none',
        scrollTrigger: {
          trigger: element,
          scrub: 0.7,
        },
      },
    );
  });
};

const initIntroSealSparkles = () => {
  const sealButton = document.querySelector('.intro-envelope__seal-button');
  const introOverlay = document.querySelector('.intro-overlay');
  const sparkleLayer = document.querySelector('.intro-envelope__sparkles');
  const seal = sealButton?.querySelector('.intro-envelope__seal');
  const sparkles = Array.from(
    sparkleLayer?.querySelectorAll('.intro-envelope__seal-sparkle') ?? [],
  );

  if (!sealButton || !introOverlay || !seal || !sparkleLayer || !sparkles.length) {
    return;
  }

  gsap.set(sparkleLayer, {
    autoAlpha: 1,
    scale: 1,
    rotation: 0,
    x: 0,
    y: 0,
  });

  gsap.timeline({
    repeat: -1,
    yoyo: true,
    defaults: {
      ease: 'sine.inOut',
    },
  })
    .to(sparkleLayer, {
      scale: 1.02,
      y: -3,
      x: 1,
      duration: 8.8,
    })
    .to(sparkleLayer, {
      scale: 1,
      y: 2,
      x: -1,
      duration: 7.6,
    });

  const sparkleTimelines = sparkles.map((sparkle, index) => {
    const duration = Number(sparkle.dataset.duration) || 4.8;
    const delay = Number(sparkle.dataset.delay) || index * 0.4;
    const peakAlpha = Number(sparkle.dataset.alpha) || 0.8;
    const driftX = Number(sparkle.dataset.driftX) || 0;
    const driftY = Number(sparkle.dataset.driftY) || 0;
    const twirl = Number(sparkle.dataset.twirl) || 12;
    const isDust = sparkle.classList.contains('intro-envelope__seal-sparkle--dust');
    const isStar = sparkle.classList.contains('intro-envelope__seal-sparkle--star');
    const baseAlpha = isDust ? 0.12 : isStar ? 0.26 : 0.2;
    const baseScale = isDust ? 0.34 : isStar ? 0.58 : 0.5;
    const peakScale = isDust ? 0.62 : isStar ? 1.04 : 0.88;
    const settleScale = isDust ? 0.44 : isStar ? 0.72 : 0.62;
    const highlightAlpha = Math.min(peakAlpha + (isDust ? 0.14 : 0.2), 1);
    const settleAlpha = Math.max(baseAlpha + (isDust ? 0.1 : 0.16), highlightAlpha * 0.68);

    gsap.set(sparkle, {
      '--seal-sparkle-alpha': baseAlpha,
      '--seal-sparkle-scale': baseScale,
      '--seal-sparkle-drift-x': '0px',
      '--seal-sparkle-drift-y': '0px',
      '--seal-sparkle-rotate': '0deg',
    });

    return gsap.timeline({
      repeat: -1,
      repeatDelay: 0.36 + (index % 4) * 0.14,
      delay,
      defaults: {
        ease: 'sine.inOut',
      },
    })
      .to(sparkle, {
        '--seal-sparkle-alpha': highlightAlpha,
        '--seal-sparkle-scale': peakScale,
        '--seal-sparkle-drift-x': `${driftX}px`,
        '--seal-sparkle-drift-y': `${driftY}px`,
        '--seal-sparkle-rotate': `${twirl}deg`,
        duration: duration * 0.2,
        ease: 'power2.out',
      })
      .to(sparkle, {
        '--seal-sparkle-alpha': settleAlpha,
        '--seal-sparkle-scale': settleScale,
        '--seal-sparkle-drift-x': `${driftX * -0.3}px`,
        '--seal-sparkle-drift-y': `${driftY * -0.18}px`,
        '--seal-sparkle-rotate': `${twirl * 0.2}deg`,
        duration: duration * 0.16,
        ease: 'sine.out',
      })
      .to(sparkle, {
        '--seal-sparkle-alpha': baseAlpha,
        '--seal-sparkle-scale': baseScale,
        '--seal-sparkle-drift-x': '0px',
        '--seal-sparkle-drift-y': '0px',
        '--seal-sparkle-rotate': '0deg',
        duration: duration * 0.24,
        ease: 'power1.in',
      });
  });

  const setHoverState = (active) => {
    if (introOverlay.classList.contains('is-activating')) {
      return;
    }

    gsap.to(sparkleLayer, {
      scale: active ? 1.015 : 1,
      rotation: 0,
      duration: active ? 0.45 : 0.6,
      ease: 'power2.out',
      overwrite: 'auto',
    });

    gsap.to(seal, {
      scale: active ? 1.05 : 1,
      duration: active ? 0.45 : 0.6,
      ease: 'power2.out',
      overwrite: 'auto',
    });
    sparkleTimelines.forEach((timeline) => {
      timeline.timeScale(active ? 1.22 : 1);
    });
  };

  sealButton.addEventListener('pointerenter', () => setHoverState(true));
  sealButton.addEventListener('pointerleave', () => setHoverState(false));
  sealButton.addEventListener('focus', () => setHoverState(true));
  sealButton.addEventListener('blur', () => setHoverState(false));
};

const initStoryAlbum = () => {
  const album = document.querySelector('[data-story-album]');
  const slides = Array.from(album?.querySelectorAll('[data-story-slide]') ?? []);

  if (!album || slides.length === 0) {
    return;
  }

  gsap.set(slides, {
    autoAlpha: 0,
    scale: 1.015,
  });

  gsap.set(slides[0], {
    autoAlpha: 1,
    scale: 1,
  });

  if (slides.length === 1 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return;
  }

  const timeline = gsap.timeline({
    repeat: -1,
    defaults: {
      ease: 'sine.inOut',
    },
  });

  slides.forEach((slide, index) => {
    const nextSlide = slides[(index + 1) % slides.length];

    timeline
      .to(slide, {
        scale: 1.03,
        duration: 5.6,
        ease: 'none',
      })
      .add(() => {
        nextSlide.classList.add('is-active');
      })
      .to(
        nextSlide,
        {
          autoAlpha: 1,
          scale: 1,
          duration: 1.3,
          ease: 'power2.out',
        },
        '-=0.8',
      )
      .to(
        slide,
        {
          autoAlpha: 0,
          scale: 1.05,
          duration: 1.3,
          ease: 'power2.inOut',
          onComplete: () => {
            slide.classList.remove('is-active');
          },
        },
        '<',
      );
  });

  album.addEventListener('mouseenter', () => {
    timeline.pause();
  });

  album.addEventListener('mouseleave', () => {
    timeline.resume();
  });
};

const initStoryMilestone = () => {
  const milestone = document.querySelector('[data-story-verse]');
  const copy = milestone?.querySelector('[data-story-verse-copy]');
  const quote = milestone?.querySelector('[data-story-verse-quote]');
  const citation = milestone?.querySelector('[data-story-verse-cite]');
  const glow = milestone?.querySelector('[data-story-verse-glow]');
  const frame = milestone?.querySelector('[data-story-verse-frame]');
  const ornaments = Array.from(
    milestone?.querySelectorAll('[data-story-verse-ornament]') ?? [],
  );

  if (!milestone || !copy || !quote || !citation || !glow || !frame || !ornaments.length) {
    return;
  }

  const staticParts = [glow, frame, ...ornaments, quote, citation, copy];

  staticParts.forEach((part) => {
    part.style.removeProperty('transform');
    part.style.removeProperty('opacity');
    part.style.removeProperty('visibility');
    part.style.removeProperty('translate');
    part.style.removeProperty('rotate');
    part.style.removeProperty('scale');
  });
};

export const initAnimations = () => {
  lenisInstance = initLenis();
  initIntroSealSparkles();
  initScrollAnimations();
  initParallax();
  initStoryAlbum();
  initStoryMilestone();

  window.addEventListener('load', () => ScrollTrigger.refresh(), { once: true });
};
