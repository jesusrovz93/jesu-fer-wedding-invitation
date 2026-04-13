import Alpine from 'alpinejs';
import './style.css';
import {
  initAnimations,
  playHeroRevealSequence,
  runEnvelopeIntroSequence,
  setScrollLocked,
} from './animations/initAnimations.js';
import { siteContent } from './content/siteContent.js';

// ------------------------------------------------------------
// Configuracion base
// ------------------------------------------------------------

const STORY_PHOTO_DIRECTORY = '/img/gallery/';
const STORY_PRELOAD_COUNT = 5;
const DEFAULT_COUNTDOWN = Object.freeze({
  days: '00',
  hours: '00',
  minutes: '00',
  seconds: '00',
});
const INTRO_SPARKLES = Object.freeze(
  Array.from({ length: 22 }, (_, index) => ({
    id: `sparkle-${index + 1}`,
    top: `${6 + ((index * 41) % 86)}%`,
    left: `${4 + ((index * 57) % 92)}%`,
    size: 1.4 + (index % 4) * 1.1,
    duration: 2 + (index % 5) * 0.55,
    delay: (index * 0.38) % 3.8,
  })),
);
const createEnvelopeSparkles = () => {
  const sparkleBlueprints = [
    { x: -28, y: -31, kind: 'star', tone: 'pearl', size: 6.4 },
    { x: -10, y: -33, kind: 'glint', tone: 'champagne', size: 5.6 },
    { x: 8, y: -31, kind: 'dust', tone: 'pearl', size: 3.2 },
    { x: 27, y: -30, kind: 'star', tone: 'gold', size: 6.1 },
    { x: -37, y: -20, kind: 'glint', tone: 'pearl', size: 5.3 },
    { x: -22, y: -17, kind: 'dust', tone: 'champagne', size: 3.1 },
    { x: -5, y: -19, kind: 'star', tone: 'champagne', size: 5.8 },
    { x: 14, y: -18, kind: 'glint', tone: 'gold', size: 4.9 },
    { x: 31, y: -17, kind: 'dust', tone: 'pearl', size: 2.9 },
    { x: -40, y: -7, kind: 'star', tone: 'pearl', size: 5.7 },
    { x: -26, y: -8, kind: 'dust', tone: 'gold', size: 2.8 },
    { x: -12, y: -7, kind: 'glint', tone: 'champagne', size: 4.8 },
    { x: 6, y: -8, kind: 'dust', tone: 'pearl', size: 2.8 },
    { x: 21, y: -6, kind: 'star', tone: 'gold', size: 5.6 },
    { x: 37, y: -8, kind: 'glint', tone: 'pearl', size: 4.7 },
    { x: -35, y: 8, kind: 'dust', tone: 'champagne', size: 3.1 },
    { x: -18, y: 10, kind: 'star', tone: 'champagne', size: 5.5 },
    { x: 0, y: 9, kind: 'glint', tone: 'gold', size: 4.8 },
    { x: 17, y: 10, kind: 'dust', tone: 'pearl', size: 3 },
    { x: 35, y: 8, kind: 'star', tone: 'pearl', size: 5.7 },
    { x: -30, y: 22, kind: 'glint', tone: 'champagne', size: 5 },
    { x: -13, y: 21, kind: 'dust', tone: 'gold', size: 2.9 },
    { x: 5, y: 22, kind: 'star', tone: 'gold', size: 5.8 },
    { x: 23, y: 20, kind: 'glint', tone: 'pearl', size: 4.9 },
    { x: -19, y: 31, kind: 'dust', tone: 'pearl', size: 3 },
    { x: -1, y: 32, kind: 'star', tone: 'champagne', size: 5.6 },
    { x: 18, y: 30, kind: 'dust', tone: 'gold', size: 2.8 },
    { x: -30, y: 0, kind: 'glint', tone: 'pearl', size: 4.6 },
    { x: 29, y: 2, kind: 'dust', tone: 'champagne', size: 3 },
    { x: 0, y: -22, kind: 'star', tone: 'pearl', size: 5.3 },
    { x: 0, y: 22, kind: 'glint', tone: 'champagne', size: 4.7 },
    { x: -8, y: 0, kind: 'dust', tone: 'gold', size: 2.7 },
    { x: 9, y: 0, kind: 'dust', tone: 'pearl', size: 2.7 },
  ];
  const driftPattern = [
    { x: -1, y: -1 },
    { x: 1, y: -1 },
    { x: 1, y: 0 },
    { x: -1, y: 1 },
    { x: 0, y: 1 },
  ];

  return Object.freeze(
    sparkleBlueprints.map((sparkle, index) => {
      const driftDirection = driftPattern[index % driftPattern.length];
      const driftDistance =
        sparkle.kind === 'dust' ? 0.9 : sparkle.kind === 'glint' ? 1.5 : 2;
      const baseAlpha =
        sparkle.kind === 'dust'
          ? 0.18 + (index % 3) * 0.03
          : sparkle.kind === 'glint'
            ? 0.3 + (index % 4) * 0.04
            : 0.42 + (index % 4) * 0.05;
      const baseTwirl =
        sparkle.kind === 'dust' ? 4 : sparkle.kind === 'glint' ? 8 : 10;

      return {
        id: `envelope-sparkle-${index + 1}`,
        kind: sparkle.kind,
        tone: sparkle.tone,
        top: `${50 + sparkle.y}%`,
        left: `${50 + sparkle.x}%`,
        size: sparkle.size,
        rotation: -18 + ((index * 11) % 36),
        duration: 4.7 + (index % 5) * 0.42,
        delay: (index * 0.34) % 6.2,
        alpha: Number(baseAlpha.toFixed(2)),
        driftX: Number((driftDirection.x * driftDistance).toFixed(2)),
        driftY: Number((driftDirection.y * driftDistance * 0.9).toFixed(2)),
        twirl: (index % 2 === 0 ? 1 : -1) * baseTwirl,
      };
    }),
  );
};

const ENVELOPE_SPARKLES = createEnvelopeSparkles();
const SEAL_TRAIL_PARTICLES = Object.freeze([
  {
    id: 'seal-trail-1',
    size: 7,
    angle: -18,
    delay: 0.02,
    duration: 1.12,
    alpha: 0.42,
    endX: -10,
    endY: -22,
    rotate: -14,
  },
  {
    id: 'seal-trail-2',
    size: 5,
    angle: -30,
    delay: 0.08,
    duration: 1.18,
    alpha: 0.34,
    endX: -22,
    endY: -34,
    rotate: 10,
  },
  {
    id: 'seal-trail-3',
    size: 8,
    angle: -6,
    delay: 0.12,
    duration: 1.24,
    alpha: 0.46,
    endX: -4,
    endY: -44,
    rotate: 16,
  },
  {
    id: 'seal-trail-4',
    size: 6,
    angle: 10,
    delay: 0.16,
    duration: 1.1,
    alpha: 0.36,
    endX: 10,
    endY: -36,
    rotate: -10,
  },
  {
    id: 'seal-trail-5',
    size: 9,
    angle: 18,
    delay: 0.21,
    duration: 1.32,
    alpha: 0.5,
    endX: 20,
    endY: -42,
    rotate: 14,
  },
  {
    id: 'seal-trail-6',
    size: 4,
    angle: 28,
    delay: 0.29,
    duration: 1.26,
    alpha: 0.28,
    endX: 28,
    endY: -30,
    rotate: -20,
  },
  {
    id: 'seal-trail-7',
    size: 5,
    angle: -42,
    delay: 0.24,
    duration: 1.36,
    alpha: 0.26,
    endX: -30,
    endY: -28,
    rotate: 20,
  },
  {
    id: 'seal-trail-8',
    size: 6,
    angle: 38,
    delay: 0.34,
    duration: 1.42,
    alpha: 0.3,
    endX: 30,
    endY: -24,
    rotate: -18,
  },
  {
    id: 'seal-trail-9',
    size: 7,
    angle: 4,
    delay: 0.18,
    duration: 1.2,
    alpha: 0.38,
    endX: 4,
    endY: -30,
    rotate: 8,
  },
  {
    id: 'seal-trail-10',
    size: 5,
    angle: -2,
    delay: 0.26,
    duration: 1.3,
    alpha: 0.24,
    endX: -2,
    endY: -52,
    rotate: -6,
  },
]);

const createInitialForm = () => ({
  name: '',
  attending: '',
  food: '',
  drinkPrimary: '',
  drinkSecondary: '',
  notes: '',
});

const formatOrdinal = (value) => String(value).padStart(2, '0');

const normalizeStoryPhotos = (photos = []) =>
  photos
    .filter((photo) => typeof photo.src === 'string' && photo.src.startsWith(STORY_PHOTO_DIRECTORY))
    .map((photo, index) => ({
      index,
      id: `memory-${index + 1}`,
      label: photo.label || `Recuerdo ${formatOrdinal(index + 1)}`,
      title: photo.title || `Momento ${formatOrdinal(index + 1)}`,
      src: encodeURI(photo.src),
      alt: photo.alt || `Recuerdo ${index + 1} de la relacion de Jesu y Fer`,
    }));

const normalizeStoryFeaturePhoto = (photo) => {
  if (typeof photo?.src !== 'string') {
    return null;
  }

  return {
    index: -1,
    id: 'memory-feature',
    label: 'Portada',
    title: 'Nuestra historia',
    src: encodeURI(photo.src),
    alt: photo.alt || 'Portada de la historia de Jesu y Fer',
  };
};

const createStoryShowcasePhotos = (featureImage, photos = []) => {
  const featurePhoto = normalizeStoryFeaturePhoto(featureImage);
  const galleryPhotos = featurePhoto
    ? photos.filter((photo) => photo.src !== featurePhoto.src)
    : photos;

  return Object.freeze(
    [featurePhoto, ...galleryPhotos].filter(Boolean).map((photo, index) => ({
      ...photo,
      slideId: `story-slide-${index + 1}`,
    })),
  );
};

const preloadStoryPhotos = (photos = []) => {
  if (!Array.isArray(photos) || photos.length === 0) {
    return;
  }

  const prioritizedPhotos = Array.from(
    new Set(
      photos
        .map((photo) => photo?.src)
        .filter((src) => typeof src === 'string' && src.startsWith(STORY_PHOTO_DIRECTORY)),
    ),
  ).slice(0, STORY_PRELOAD_COUNT);

  if (!prioritizedPhotos.length) {
    return;
  }

  const warmup = () => {
    prioritizedPhotos.forEach((src, index) => {
      const image = new Image();
      image.decoding = 'async';
      image.fetchPriority = index === 0 ? 'high' : 'auto';
      image.src = src;
    });
  };

  if (typeof window.requestIdleCallback === 'function') {
    window.requestIdleCallback(warmup, { timeout: 1200 });
    return;
  }

  window.setTimeout(warmup, 240);
};

const playAudio = async (audio) => {
  if (!audio) {
    return false;
  }

  try {
    await audio.play();
    return true;
  } catch (error) {
    return false;
  }
};

const getCountdownState = (targetDate) => {
  const distance = new Date(targetDate).getTime() - Date.now();
  const safeDistance = Math.max(distance, 0);
  const days = Math.floor(safeDistance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((safeDistance / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((safeDistance / (1000 * 60)) % 60);
  const seconds = Math.floor((safeDistance / 1000) % 60);

  return {
    days: String(days).padStart(2, '0'),
    hours: String(hours).padStart(2, '0'),
    minutes: String(minutes).padStart(2, '0'),
    seconds: String(seconds).padStart(2, '0'),
  };
};

const setMetaContent = (selector, content) => {
  const element = document.querySelector(selector);

  if (element && content) {
    element.setAttribute('content', content);
  }
};

const getAbsoluteUrl = (path = '/') => new URL(path, window.location.origin).toString();

const formatSelectedDrinks = (primary, secondary) =>
  [primary, secondary].filter(Boolean).join(' | ');

// ------------------------------------------------------------
// SEO y structured data
// ------------------------------------------------------------

const buildStructuredData = (content) => {
  const primaryEvent = content.events.list[0] ?? {};

  return {
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: `Boda de ${content.couple.names}`,
    description: content.meta.description,
    startDate: content.countdown.targetDate,
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    eventStatus: 'https://schema.org/EventScheduled',
    image: (content.meta.structuredDataImages || [content.meta.socialImage])
      .filter(Boolean)
      .map((path) => getAbsoluteUrl(path)),
    location: {
      '@type': 'Place',
      name: primaryEvent.venue || content.couple.locationLabel,
      address: {
        '@type': 'PostalAddress',
        streetAddress: primaryEvent.address || '',
        addressLocality: content.couple.locationLabel,
      },
    },
    organizer: {
      '@type': 'Person',
      name: content.couple.names,
    },
  };
};

const applySeo = (content) => {
  const currentUrl = window.location.href;
  const imageUrl = getAbsoluteUrl(content.meta.socialImage || '/portrail/hero.JPG');
  const structuredDataTag = document.querySelector('#structured-data');
  const canonicalTag = document.querySelector('link[rel="canonical"]');

  document.title = content.meta.title;
  setMetaContent('meta[name="description"]', content.meta.description);
  setMetaContent('meta[property="og:title"]', content.meta.title);
  setMetaContent('meta[property="og:description"]', content.meta.description);
  setMetaContent('meta[property="og:url"]', currentUrl);
  setMetaContent('meta[property="og:image"]', imageUrl);
  setMetaContent('meta[name="twitter:title"]', content.meta.title);
  setMetaContent('meta[name="twitter:description"]', content.meta.description);
  setMetaContent('meta[name="twitter:image"]', imageUrl);

  if (canonicalTag) {
    canonicalTag.setAttribute('href', currentUrl);
  }

  if (structuredDataTag) {
    structuredDataTag.textContent = JSON.stringify(buildStructuredData(content));
  }
};

const storyPhotos = normalizeStoryPhotos(siteContent.story.gallery?.photos);
const storyShowcasePhotos = createStoryShowcasePhotos(siteContent.story.featureImage, storyPhotos);

applySeo(siteContent);
preloadStoryPhotos(storyShowcasePhotos);

window.Alpine = Alpine;

// ------------------------------------------------------------
// Alpine controller
// Mantiene solo comportamiento e integraciones.
// La estructura visual vive en index.html.
// ------------------------------------------------------------

Alpine.data('weddingInvitation', () => ({
  content: siteContent,
  storyShowcasePhotos,
  storyShowcaseCount: formatOrdinal(storyShowcasePhotos.length),
  introSparkles: INTRO_SPARKLES,
  envelopeSparkles: ENVELOPE_SPARKLES,
  sealTrailParticles: SEAL_TRAIL_PARTICLES,
  playingMusic: false,
  introVisible: true,
  introBusy: false,
  introComplete: false,
  mobileNavOpen: false,
  navScrolled: false,
  activeSection: 'inicio',
  activeFaq: 0,
  countdown: { ...DEFAULT_COUNTDOWN },
  form: createInitialForm(),
  submitState: 'idle',
  submitMessage: '',
  countdownTimer: null,
  sectionObserver: null,
  scrollHandler: null,
  init() {
    setScrollLocked(true);
    this.updateCountdown();
    this.countdownTimer = window.setInterval(() => this.updateCountdown(), 1000);
    this.setupSectionObserver();
    this.scrollHandler = () => {
      this.navScrolled = window.scrollY > 60;
    };
    window.addEventListener('scroll', this.scrollHandler, { passive: true });
    this.scrollHandler();
  },
  destroy() {
    window.clearInterval(this.countdownTimer);
    this.sectionObserver?.disconnect();
    window.removeEventListener('scroll', this.scrollHandler);
    setScrollLocked(false);
  },
  updateCountdown() {
    this.countdown = getCountdownState(this.content.countdown.targetDate);
  },
  setupSectionObserver() {
    const sections = document.querySelectorAll('header[id], section[id]');

    if (!sections.length || !('IntersectionObserver' in window)) {
      return;
    }

    this.sectionObserver = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort((first, second) => second.intersectionRatio - first.intersectionRatio);

        if (visibleSections[0]?.target?.id) {
          this.activeSection = visibleSections[0].target.id;
        }
      },
      {
        rootMargin: '-34% 0px -48% 0px',
        threshold: [0.15, 0.3, 0.55, 0.75],
      },
    );

    sections.forEach((section) => this.sectionObserver.observe(section));
  },
  goToSection(selector) {
    this.mobileNavOpen = false;
    document.querySelector(selector)?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  },
  openInvitation() {
    if (this.introBusy || !this.introVisible) {
      return;
    }

    this.introBusy = true;

    runEnvelopeIntroSequence({
      overlay: this.$refs.introOverlay,
      seal: this.$refs.introSeal,
      sparkleLayer: this.$refs.introSparkles,
      flap: this.$refs.introFlap,
      glow: this.$refs.introGlow,
      flash: this.$refs.introFlash,
    }).then(() => {
      this.introVisible = false;
      this.introComplete = true;
      this.introBusy = false;
      setScrollLocked(false);
      playHeroRevealSequence(document);
      playAudio(this.$refs.audio);
    });
  },
  selectAttendance(value) {
    this.form.attending = value;

    if (value === 'no') {
      this.form.food = '';
      this.form.drinkPrimary = '';
      this.form.drinkSecondary = '';
    }
  },
  async toggleMusic() {
    const audio = this.$refs.audio;

    if (!audio || !this.content.music.url) {
      this.submitMessage = 'Agrega la pista en la configuracion para activar la musica.';
      return;
    }

    if (audio.paused) {
      const started = await playAudio(audio);

      if (!started) {
        this.submitMessage = 'El navegador requiere una interaccion previa para reproducir audio.';
      }

      return;
    }

    audio.pause();
  },
  async submitRsvp() {
    if (!this.form.name.trim() || !this.form.attending) {
      this.submitState = 'error';
      this.submitMessage = 'Por favor completa tu nombre y confirma si asistirás.';
      return;
    }

    if (
      this.form.attending === 'yes' &&
      (!this.form.food || !this.form.drinkPrimary || !this.form.drinkSecondary)
    ) {
      this.submitState = 'error';
      this.submitMessage = 'Falta seleccionar el plato principal y las dos bebidas.';
      return;
    }

    this.submitState = 'loading';
    this.submitMessage = 'Guardando tu respuesta...';

    try {
      const { saveGuestRsvp } = await import('./firebase/rsvp.js');
      const result = await saveGuestRsvp({
        name: this.form.name.trim(),
        attending: this.form.attending === 'yes',
        food: this.form.attending === 'yes' ? this.form.food : '',
        drink:
          this.form.attending === 'yes'
            ? formatSelectedDrinks(this.form.drinkPrimary, this.form.drinkSecondary)
            : '',
        notes: this.form.notes.trim(),
      });

      this.submitState = 'success';
      this.submitMessage =
        result.mode === 'firestore'
          ? 'Tu RSVP fue enviado con exito. Gracias por acompañarnos.'
          : 'Tu RSVP se guardo en modo local. Conecta Firebase para enviarlo a Firestore.';

      this.form = createInitialForm();
    } catch (error) {
      this.submitState = 'error';
      this.submitMessage = 'No pudimos guardar tu RSVP en este momento. Intenta nuevamente.';
    }
  },
}));

Alpine.start();
initAnimations();
