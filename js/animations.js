/* ==========================================================================
   animations.js — hero intro, scroll reveals, marquee, project previews
   Visual states live in css/animations.css; this file only toggles classes
   and sets a few CSS custom properties.
   ========================================================================== */
(() => {
  'use strict';

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = window.matchMedia('(min-width: 64rem) and (hover: hover) and (pointer: fine)');

  /* ------------------------------------------------------------------------
     Split a heading into masked words (keeps nested spans such as the muted
     part of the hero title intact).
     ------------------------------------------------------------------------ */
  function splitWords(element) {
    let index = 0;

    const walk = (node) => {
      [...node.childNodes].forEach((child) => {
        if (child.nodeType === Node.ELEMENT_NODE) {
          walk(child);
          return;
        }
        if (child.nodeType !== Node.TEXT_NODE || !child.textContent.trim()) return;

        const fragment = document.createDocumentFragment();
        child.textContent.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) {
            fragment.append(' ');
            return;
          }
          const outer = document.createElement('span');
          const inner = document.createElement('span');
          outer.className = 'split-word';
          inner.className = 'split-word__inner';
          inner.style.setProperty('--word-index', index++);
          inner.textContent = part;
          outer.append(inner);
          fragment.append(outer);
        });
        child.replaceWith(fragment);
      });
    };

    // Screen readers read the original sentence, not word fragments.
    element.setAttribute('aria-label', element.textContent.replace(/\s+/g, ' ').trim());
    walk(element);
    [...element.children].forEach((child) => child.setAttribute('aria-hidden', 'true'));
  }

  /* ------------------------------------------------------------------------
     Hero intro sequence
     ------------------------------------------------------------------------ */
  function initIntro() {
    const root = document.documentElement;

    if (!reducedMotion.matches) {
      document.querySelectorAll('[data-split]').forEach(splitWords);
    }

    // Elements fade in after the headline has started rising.
    document.querySelectorAll('[data-intro]').forEach((el, i) => {
      el.style.setProperty('--intro-delay', `${400 + i * 110}ms`);
    });

    // Two frames so the initial (hidden) state is painted before transitioning.
    requestAnimationFrame(() => requestAnimationFrame(() => root.classList.add('is-loaded')));
  }

  /* ------------------------------------------------------------------------
     Scroll reveals — siblings revealed together are staggered slightly
     ------------------------------------------------------------------------ */
  function initReveals() {
    const items = [...document.querySelectorAll('[data-reveal]')];
    if (!items.length) return;

    if (!('IntersectionObserver' in window) || reducedMotion.matches) {
      items.forEach((item) => item.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting);

      visible.forEach((entry, i) => {
        entry.target.style.setProperty('--reveal-delay', `${i * 90}ms`);
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });

    items.forEach((item) => observer.observe(item));
  }

  /* ------------------------------------------------------------------------
     Marquee — duplicate the list once for a seamless -50% loop and keep the
     speed constant regardless of how many technologies are listed.
     ------------------------------------------------------------------------ */
  function initMarquee() {
    const PIXELS_PER_SECOND = 45;

    document.querySelectorAll('[data-marquee]').forEach((track) => {
      const list = track.querySelector('.marquee__list');
      if (!list) return;

      const clone = list.cloneNode(true);
      clone.setAttribute('aria-hidden', 'true');
      track.append(clone);

      const setDuration = () => {
        const seconds = Math.max(20, list.scrollWidth / PIXELS_PER_SECOND);
        track.style.setProperty('--marquee-duration', `${seconds.toFixed(1)}s`);
      };

      setDuration();
      document.fonts?.ready.then(setDuration);
      track.classList.add('is-animated');
    });
  }

  /* ------------------------------------------------------------------------
     Project preview — a project with a .project__media image shows it next to
     the cursor on desktop.
     ------------------------------------------------------------------------ */
  function initProjectPreviews() {
    document.querySelectorAll('.project').forEach((project) => {
      const media = project.querySelector('.project__media');
      const area = project.querySelector('.project__inner');
      if (!media || !area) return;

      let frame;

      area.addEventListener('pointermove', (event) => {
        if (!finePointer.matches) return;
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(() => {
          const bounds = area.getBoundingClientRect();
          const x = event.clientX - bounds.left + 24;
          const y = event.clientY - bounds.top - media.offsetHeight / 2;
          media.style.setProperty('--preview-x', `${x}px`);
          media.style.setProperty('--preview-y', `${y}px`);
        });
      });

      area.addEventListener('pointerenter', () => {
        if (finePointer.matches) project.classList.add('is-previewing');
      });
      area.addEventListener('pointerleave', () => project.classList.remove('is-previewing'));
    });
  }

  initIntro();
  initReveals();
  initMarquee();
  initProjectPreviews();
})();
