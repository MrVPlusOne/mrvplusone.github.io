import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Respect reduced motion preference
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!prefersReducedMotion) {
  // Hero entrance animation
  const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });

  heroTl
    .from('#hero-title', {
      y: 40,
      opacity: 0,
      duration: 1,
    })
    .from('#hero-tagline', {
      y: 30,
      opacity: 0,
      duration: 0.8,
    }, '-=0.6')
    .from('#hero-org', {
      y: 20,
      opacity: 0,
      duration: 0.8,
    }, '-=0.5')
    .from('#hero-role', {
      y: 20,
      opacity: 0,
      duration: 0.8,
    }, '-=0.5')
    .from('#hero-links', {
      y: 20,
      opacity: 0,
      duration: 0.8,
    }, '-=0.4');

  // Scroll-triggered section reveals
  const sections = document.querySelectorAll('#about, #journey, #publications, #impact, #contact');
  sections.forEach(section => {
    gsap.from(section, {
      scrollTrigger: {
        trigger: section,
        start: 'top 85%',
        toggleActions: 'play none none none',
      },
      y: 60,
      opacity: 0,
      duration: 1,
      ease: 'power3.out',
    });
  });

  // Timeline items stagger
  const timelineItems = document.querySelectorAll('.timeline-item');
  timelineItems.forEach((item, i) => {
    gsap.from(item, {
      scrollTrigger: {
        trigger: item,
        start: 'top 85%',
        toggleActions: 'play none none none',
      },
      x: i % 2 === 0 ? -40 : 40,
      opacity: 0,
      duration: 0.8,
      ease: 'power3.out',
    });
  });

  // Timeline line draw
  const timelineLine = document.getElementById('timeline-line');
  if (timelineLine) {
    gsap.from(timelineLine, {
      scrollTrigger: {
        trigger: '#journey',
        start: 'top 70%',
        end: 'bottom 30%',
        scrub: 1,
      },
      scaleY: 0,
      transformOrigin: 'top center',
    });
  }

  // Publication cards stagger
  const pubCards = document.querySelectorAll('.pub-card');
  gsap.from(pubCards, {
    scrollTrigger: {
      trigger: '#pub-grid',
      start: 'top 85%',
      toggleActions: 'play none none none',
    },
    y: 40,
    opacity: 0,
    duration: 0.6,
    stagger: 0.1,
    ease: 'power3.out',
  });

  // Impact cards stagger
  const impactCards = document.querySelectorAll('#impact .card');
  gsap.from(impactCards, {
    scrollTrigger: {
      trigger: '#impact',
      start: 'top 85%',
      toggleActions: 'play none none none',
    },
    y: 40,
    opacity: 0,
    duration: 0.6,
    stagger: 0.15,
    ease: 'power3.out',
  });
}
