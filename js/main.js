/* ============================================================
   Lemondrop Studio — motion
   Mirrors the reference's stack: GSAP + ScrollTrigger, and native
   scrolling. Deliberately NO smooth-scroll library — the reference
   uses none, and hijacking the wheel made the page feel sluggish.

   Everything below is gated behind prefers-reduced-motion. When the
   user asks for reduced motion we bail before any ScrollTrigger and
   before any element is hidden — the page renders as plain static
   HTML with nothing missing.
   ============================================================ */
(() => {
  'use strict';

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const root = document.documentElement;

  /* ---------- always-on: things that must work without motion ---------- */
  initNav();
  initQuotes();

  if (reduced || !window.gsap) return;

  root.classList.add('js');
  gsap.registerPlugin(ScrollTrigger);

  initReveals();
  initTypewriter();
  initMarquees();
  initSeal();
  initFloats();
  initParallax();
  initArrowDraw();

  /* ============================================================ */

  /* Sticky nav switches its hairline to a dashed rule once you leave the top */
  function initNav() {
    const nav = document.getElementById('nav');
    const onScroll = () => nav.classList.toggle('is-stuck', window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    const burger = document.querySelector('.nav__burger');
    const menu = document.getElementById('mobileMenu');
    burger.addEventListener('click', () => {
      const open = burger.getAttribute('aria-expanded') === 'true';
      burger.setAttribute('aria-expanded', String(!open));
      menu.hidden = open;
      document.body.style.overflow = open ? '' : 'hidden';
    });
    menu.addEventListener('click', (e) => {
      if (e.target.tagName !== 'A') return;
      burger.setAttribute('aria-expanded', 'false');
      menu.hidden = true;
      document.body.style.overflow = '';
    });
  }

  /* Rise + fade on scroll, staggered within each section */
  function initReveals() {
    gsap.utils.toArray('[data-reveal]').forEach((el) => {
      gsap.to(el, {
        opacity: 1, y: 0, duration: 0.75, ease: 'power2.out',
        scrollTrigger: { trigger: el, start: 'top 88%', once: true }
      });
    });

    // headline lines clip up from their own mask
    gsap.utils.toArray('[data-reveal-line]').forEach((line, i) => {
      gsap.from(line, {
        yPercent: 108, duration: 0.9, ease: 'power3.out', delay: 0.12 + i * 0.09
      });
    });
  }

  /* Hero serif line types itself in, then the caret keeps blinking */
  function initTypewriter() {
    const el = document.querySelector('[data-typewriter]');
    if (!el) return;
    const text = el.dataset.text;
    el.textContent = '';
    const state = { n: 0 };
    gsap.to(state, {
      n: text.length,
      duration: 1.15,
      delay: 0.75,
      ease: 'none',
      onUpdate: () => { el.textContent = text.slice(0, Math.round(state.n)); }
    });
  }

  /* Seamless marquees — each track is duplicated, so -50% loops invisibly */
  function initMarquees() {
    document.querySelectorAll('[data-marquee]').forEach((track) => {
      // duplicate content once so the loop has something to scroll into
      track.innerHTML += track.innerHTML;
      const speed = Number(track.dataset.speed) || 36;
      gsap.to(track, {
        xPercent: -50,
        duration: speed,
        ease: 'none',
        repeat: -1
      });
    });
  }

  function initSeal() {
    const seal = document.querySelector('[data-spin]');
    if (seal) gsap.to(seal, { rotate: 360, duration: 22, ease: 'none', repeat: -1 });
  }

  /* Emoji + tape drift gently, each on its own offset so they never sync up */
  function initFloats() {
    document.querySelectorAll('[data-float]').forEach((el, i) => {
      const amt = Number(el.dataset.float) || 8;
      gsap.to(el, {
        y: -amt, rotate: i % 2 ? 3 : -3,
        duration: 2.4 + i * 0.35,
        ease: 'sine.inOut', yoyo: true, repeat: -1
      });
    });
  }

  function initParallax() {
    document.querySelectorAll('[data-parallax]').forEach((el) => {
      gsap.to(el, {
        y: Number(el.dataset.parallax),
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true }
      });
    });
  }

  /* Hand-drawn arrow draws itself when the hero settles */
  function initArrowDraw() {
    const svg = document.querySelector('[data-draw]');
    if (!svg) return;
    svg.querySelectorAll('path').forEach((p, i) => {
      const len = p.getTotalLength();
      gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
      gsap.to(p, {
        strokeDashoffset: 0,
        duration: i === 0 ? 1.1 : 0.3,
        delay: 0.9 + i * 0.9,
        ease: 'power2.inOut'
      });
    });
  }

  /* Testimonial carousel — plain transform slider, works with JS-only motion off */
  function initQuotes() {
    const track = document.getElementById('quoteTrack');
    if (!track) return;
    const count = track.children.length;
    let i = 0;
    const go = (n) => {
      i = (n + count) % count;
      track.style.transform = `translate3d(${-i * 100}%,0,0)`;
    };
    document.querySelector('[data-quote="next"]').addEventListener('click', () => go(i + 1));
    document.querySelector('[data-quote="prev"]').addEventListener('click', () => go(i - 1));
  }
})();
