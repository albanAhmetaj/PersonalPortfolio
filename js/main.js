/* ==========================================================================
   main.js — navigation, menu, contact and small UI behaviour
   ========================================================================== */
(() => {
  'use strict';

  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];

  const desktopNav = window.matchMedia('(min-width: 60rem)');

  /* ------------------------------------------------------------------------
     Header: solid background once scrolled, hides while scrolling down
     ------------------------------------------------------------------------ */
  function initHeader() {
    const header = $('[data-header]');
    if (!header) return;

    let lastY = window.scrollY;
    let ticking = false;

    const update = () => {
      const y = window.scrollY;
      const menuOpen = document.documentElement.classList.contains('menu-open');
      const scrollingDown = y > lastY;

      header.classList.toggle('is-scrolled', y > 24);
      header.classList.toggle(
        'is-hidden',
        !menuOpen && scrollingDown && y > window.innerHeight * 0.6 && !header.contains(document.activeElement)
      );

      lastY = y;
      ticking = false;
    };

    window.addEventListener('scroll', () => {
      if (!ticking) {
        window.requestAnimationFrame(update);
        ticking = true;
      }
    }, { passive: true });

    header.addEventListener('focusin', () => header.classList.remove('is-hidden'));
    update();
  }

  /* ------------------------------------------------------------------------
     Mobile menu
     ------------------------------------------------------------------------ */
  function initMobileMenu() {
    const toggle = $('[data-menu-toggle]');
    const menu = $('[data-menu]');
    if (!toggle || !menu) return;

    const links = $$('a', menu);

    const setOpen = (open, { restoreFocus = true } = {}) => {
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      menu.classList.toggle('is-open', open);
      menu.inert = !open;
      document.documentElement.classList.toggle('menu-open', open);

      if (open) {
        links[0]?.focus({ preventScroll: true });
      } else if (restoreFocus) {
        toggle.focus({ preventScroll: true });
      }
    };

    const isOpen = () => toggle.getAttribute('aria-expanded') === 'true';

    toggle.addEventListener('click', () => setOpen(!isOpen()));

    // Close before the browser follows the anchor so scrolling isn't locked.
    links.forEach((link) => link.addEventListener('click', () => setOpen(false, { restoreFocus: false })));

    document.addEventListener('keydown', (event) => {
      if (!isOpen()) return;

      if (event.key === 'Escape') {
        setOpen(false);
        return;
      }

      // Keep keyboard focus inside the menu (plus the close button).
      if (event.key === 'Tab') {
        const focusable = [toggle, ...links];
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });

    desktopNav.addEventListener('change', (event) => {
      if (event.matches && isOpen()) setOpen(false, { restoreFocus: false });
    });
  }

  /* ------------------------------------------------------------------------
     Highlight the navigation link of the section in view
     ------------------------------------------------------------------------ */
  function initActiveNav() {
    const links = $$('[data-nav-link]');
    if (!links.length || !('IntersectionObserver' in window)) return;

    const linkFor = new Map(links.map((link) => [link.hash.slice(1), link]));
    const sections = [...linkFor.keys()].map((id) => document.getElementById(id)).filter(Boolean);

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((link) => {
          const active = link === linkFor.get(entry.target.id);
          link.classList.toggle('is-active', active);
          if (active) link.setAttribute('aria-current', 'true');
          else link.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });

    sections.forEach((section) => observer.observe(section));
  }

  /* ------------------------------------------------------------------------
     Small content helpers
     ------------------------------------------------------------------------ */
  function initFooterYear() {
    $$('[data-year]').forEach((el) => {
      el.textContent = String(new Date().getFullYear());
    });
  }

  // Toolkit headings show how many tools each category lists (e.g. "08").
  function initToolkitCounts() {
    $$('[data-count]').forEach((el) => {
      const list = el.closest('.toolkit__group')?.querySelector('.toolkit__list');
      if (list) el.textContent = String(list.children.length).padStart(2, '0');
    });
  }

  function initCopyButtons() {
    $$('[data-copy]').forEach((button) => {
      if (!navigator.clipboard) {
        button.hidden = true;
        return;
      }

      const label = $('[data-copy-label]', button);
      const original = label.textContent;
      let timer;

      button.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(button.dataset.copy);
          label.textContent = 'Copied';
          button.classList.add('is-copied');
        } catch {
          label.textContent = 'Copy failed';
        }
        clearTimeout(timer);
        timer = setTimeout(() => {
          label.textContent = original;
          button.classList.remove('is-copied');
        }, 2000);
      });
    });
  }

  /* ------------------------------------------------------------------------
     Contact form
     - data-endpoint empty  → opens the visitor's email app (mailto) with the
                              message pre-filled. Nothing is sent by the site.
     - data-endpoint set    → POSTs the form to that URL (e.g. Formspree) and
                              shows the result inline.
     ------------------------------------------------------------------------ */
  function initContactForm() {
    const form = $('[data-contact-form]');
    if (!form) return;

    const endpoint = form.dataset.endpoint.trim();
    const recipient = form.dataset.email;
    const status = $('[data-form-status]', form);
    const note = $('[data-form-note]', form);
    const submit = $('button[type="submit"]', form);
    const submitLabel = $('[data-submit-label]', form);
    const fields = $$('.field__input', form);

    if (endpoint && note) note.hidden = true;

    const messageFor = (input) => {
      const { validity } = input;
      const name = input.labels[0]?.textContent.trim().toLowerCase() || 'this field';
      if (validity.valueMissing) return `Please enter your ${name}.`;
      if (validity.typeMismatch) return 'Please enter a valid email address.';
      if (validity.tooLong) return `Please shorten your ${name}.`;
      return '';
    };

    const validateField = (input) => {
      const error = document.getElementById(`${input.id}-error`);
      const message = input.checkValidity() ? '' : messageFor(input);
      input.setAttribute('aria-invalid', String(Boolean(message)));
      if (error) {
        error.textContent = message;
        if (message) input.setAttribute('aria-describedby', error.id);
        else input.removeAttribute('aria-describedby');
      }
      return !message;
    };

    fields.forEach((input) => {
      input.addEventListener('blur', () => {
        if (input.value) validateField(input);
      });
      input.addEventListener('input', () => {
        if (input.getAttribute('aria-invalid') === 'true') validateField(input);
      });
    });

    const setStatus = (text, type = '') => {
      status.textContent = text;
      status.classList.toggle('is-success', type === 'success');
      status.classList.toggle('is-error', type === 'error');
    };

    const openMailClient = (data) => {
      const body = `${data.get('message')}\n\n— ${data.get('name')} (${data.get('email')})`;
      const href = `mailto:${recipient}?subject=${encodeURIComponent(data.get('subject'))}&body=${encodeURIComponent(body)}`;
      window.location.href = href;
      setStatus(`Your email app should open with the message ready to send. If it doesn't, write to ${recipient}.`, 'success');
    };

    const sendToEndpoint = async (data) => {
      submit.disabled = true;
      submitLabel.textContent = 'Sending…';
      setStatus('');

      try {
        const response = await fetch(endpoint, {
          method: 'POST',
          body: data,
          headers: { Accept: 'application/json' },
        });
        if (!response.ok) throw new Error(`Request failed with ${response.status}`);

        form.reset();
        fields.forEach((input) => input.removeAttribute('aria-invalid'));
        setStatus('Thank you — your message has been sent. I will get back to you soon.', 'success');
      } catch {
        setStatus(`Sorry, the message could not be sent. Please email me directly at ${recipient}.`, 'error');
      } finally {
        submit.disabled = false;
        submitLabel.textContent = 'Send message';
      }
    };

    form.addEventListener('submit', (event) => {
      event.preventDefault();

      const results = fields.map(validateField);
      if (results.includes(false)) {
        fields[results.indexOf(false)].focus();
        setStatus('Please check the highlighted fields.', 'error');
        return;
      }

      const data = new FormData(form);

      // Honeypot filled → most likely a bot; pretend it worked.
      if (data.get('_gotcha')) {
        form.reset();
        setStatus('Thank you — your message has been sent.', 'success');
        return;
      }

      if (endpoint) sendToEndpoint(data);
      else openMailClient(data);
    });
  }

  initHeader();
  initMobileMenu();
  initActiveNav();
  initFooterYear();
  initToolkitCounts();
  initCopyButtons();
  initContactForm();
})();
