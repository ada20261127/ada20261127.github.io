(() => {
  'use strict';

  document.documentElement.classList.add('js');

  /* ------------------------------------------------------------------------
     Presets for the interactive 4-Part Prompt Builder
     ------------------------------------------------------------------------ */
  const PRESETS = {
    workout: {
      task: 'Make me a 4 week workout plan.',
      context: "I'm a beginner with 30 minutes, 3 days a week, and only dumbbells at home.",
      example: 'Like this: "Mon: goblet squats 3×10, push-ups 3×8"',
      format: 'A table, one row per day.',
      interview: false,
    },
    dinner: {
      task: 'Give me 3 high protein dinner ideas with short steps.',
      context: "I'm cooking for two after the gym and have 20 minutes. I've got chicken, rice, and spinach, and no oven.",
      example: 'Like this: "Chicken spinach rice bowl — 15 min, 4 steps"',
      format: 'Numbered list with prep time and 4 short steps each.',
      interview: false,
    },
    gift: {
      task: 'Find 5 birthday gift ideas for my sister.',
      context: 'Budget is under $40, she just started indoor climbing, and her birthday is next Friday.',
      example: 'Like this: "Chalk bag + refillable chalk ball — ~$28, great for beginners"',
      format: 'Short bullet list with estimated price and why it fits.',
      interview: true,
    },
    email: {
      task: 'Draft a short follow up email asking for an update on my project proposal.',
      context: 'Sent to a busy client 5 days ago. Friendly and direct, no pressure, under 90 words.',
      example: 'Like this: "Hi Sam, quick check in on the proposal from Monday. Happy to jump on a 10 minute call or adjust the scope."',
      format: 'Subject line + 3 short sentences.',
      interview: false,
    },
    blank: {
      task: '',
      context: '',
      example: '',
      format: '',
      interview: false,
    },
  };

  /* ------------------------------------------------------------------------
     Clipboard helper with fallback
     ------------------------------------------------------------------------ */
  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return;
    }
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
  }

  function flashCopied(btn, label) {
    const original = btn.dataset.originalLabel || btn.textContent.trim();
    btn.dataset.originalLabel = original;
    btn.textContent = label || 'Copied';
    btn.classList.add('is-copied');
    clearTimeout(btn._copyTimer);
    btn._copyTimer = setTimeout(() => {
      btn.textContent = original;
      btn.classList.remove('is-copied');
    }, 1800);
  }

  /* ------------------------------------------------------------------------
     Wire up static copy buttons & print buttons
     ------------------------------------------------------------------------ */
  document.querySelectorAll('[data-copy-target]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const target = document.querySelector(btn.dataset.copyTarget);
      if (!target) return;
      try {
        await copyText(target.textContent.trim());
        flashCopied(btn, 'Copied');
      } catch {
        flashCopied(btn, 'Select & copy');
      }
    });
  });

  document.querySelectorAll('[data-copy-text]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      try {
        await copyText(btn.dataset.copyText);
        flashCopied(btn, 'Copied');
      } catch {
        flashCopied(btn, 'Copy failed');
      }
    });
  });

  document.querySelectorAll('[data-print-btn]').forEach((btn) => {
    btn.addEventListener('click', () => window.print());
  });

  /* ------------------------------------------------------------------------
     Interactive 4-Part Prompt Builder
     ------------------------------------------------------------------------ */
  const inputTask = document.getElementById('input-task');
  const inputContext = document.getElementById('input-context');
  const inputExample = document.getElementById('input-example');
  const inputFormat = document.getElementById('input-format');
  const inputInterview = document.getElementById('input-interview');
  const previewEl = document.getElementById('builder-preview');
  const meterFill = document.getElementById('builder-meter');
  const scoreEl = document.getElementById('builder-score');
  const tipEl = document.getElementById('builder-tip');
  const copyBuiltBtn = document.getElementById('copy-built-btn');
  const resetBtn = document.getElementById('reset-builder-btn');
  const presetBtns = document.querySelectorAll('.preset-btn');

  function assemblePrompt() {
    const task = inputTask.value.trim();
    const context = inputContext.value.trim();
    const example = inputExample.value.trim();
    const format = inputFormat.value.trim();
    const interview = inputInterview.checked;

    const lines = [];
    if (task) lines.push(task);
    if (context) lines.push(context);
    if (example) lines.push(example);
    if (format) {
      const hasLabel = /^format\s*:/i.test(format);
      lines.push(hasLabel ? format : `Format: ${format}`);
    }
    if (interview) {
      lines.push('Ask me questions before you start.');
    }

    const filledCount = [task, context, example, format].filter(Boolean).length;
    const pct = (filledCount / 4) * 100;

    meterFill.style.transform = `scaleX(${pct / 100})`;
    if (filledCount === 4) {
      meterFill.style.backgroundColor = '#34d399';
      tipEl.textContent = 'All 4 parts filled and ready to paste into your AI app.';
    } else if (filledCount >= 2) {
      meterFill.style.backgroundColor = '#f5a623';
      const missing = [];
      if (!task) missing.push('Task');
      if (!context) missing.push('Context');
      if (!example) missing.push('Example');
      if (!format) missing.push('Format');
      tipEl.textContent = `Missing: ${missing.join(', ')}. Add them so AI has less to guess.`;
    } else {
      meterFill.style.backgroundColor = '#f87171';
      tipEl.textContent = 'Fill in the 4 parts, or pick a preset above.';
    }

    scoreEl.textContent = `${filledCount} / 4 parts`;
    previewEl.textContent = lines.length
      ? lines.join('\n\n')
      : 'Your assembled prompt will appear here as you type…';
    copyBuiltBtn.disabled = lines.length === 0;
  }

  function applyPreset(name) {
    const p = PRESETS[name];
    if (!p) return;
    inputTask.value = p.task;
    inputContext.value = p.context;
    inputExample.value = p.example;
    inputFormat.value = p.format;
    inputInterview.checked = Boolean(p.interview);

    presetBtns.forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.preset === name);
    });
    assemblePrompt();
  }

  if (inputTask && previewEl) {
    [inputTask, inputContext, inputExample, inputFormat].forEach((el) => {
      el.addEventListener('input', () => {
        presetBtns.forEach((btn) => btn.classList.remove('is-active'));
        assemblePrompt();
      });
    });

    inputInterview.addEventListener('change', assemblePrompt);

    presetBtns.forEach((btn) => {
      btn.addEventListener('click', () => applyPreset(btn.dataset.preset));
    });

    resetBtn.addEventListener('click', () => applyPreset('blank'));

    copyBuiltBtn.addEventListener('click', async () => {
      const text = previewEl.textContent.trim();
      if (!text || copyBuiltBtn.disabled) return;
      try {
        await copyText(text);
        flashCopied(copyBuiltBtn, 'Copied');
      } catch {
        flashCopied(copyBuiltBtn, 'Select & copy');
      }
    });

    applyPreset('workout');
  }

  /* ------------------------------------------------------------------------
     Email Signup Form (Cloudflare Worker JSON POST + safe unconfigured state)
     ------------------------------------------------------------------------ */
  const emailForm = document.getElementById('email-form');
  const emailInput = document.getElementById('subscriber-email');
  const websiteInput = document.getElementById('subscriber-website');
  const submitBtn = document.getElementById('email-submit-btn');
  const formStatus = document.getElementById('form-status');

  if (emailForm && emailInput && formStatus) {
    emailInput.addEventListener('input', () => {
      if (!emailInput.hasAttribute('aria-invalid')) return;
      emailInput.removeAttribute('aria-invalid');
      formStatus.className = 'form-status caption-1';
      formStatus.textContent = '';
    });

    emailForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const email = emailInput.value.trim();
      const website = websiteInput ? websiteInput.value.trim() : '';
      const endpoint = (emailForm.dataset.endpoint || '').trim();

      formStatus.className = 'form-status caption-1';

      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        formStatus.classList.add('is-error');
        formStatus.textContent = email
          ? 'That email address looks incomplete. Check it and try again.'
          : 'Enter your email address to get the cheat sheet.';
        emailInput.setAttribute('aria-invalid', 'true');
        emailInput.focus();
        return;
      }

      if (!endpoint || endpoint.includes('[FILL IN')) {
        formStatus.classList.add('is-info');
        formStatus.textContent =
          'Email signup is not connected yet. Use "Print or save this page as a PDF" to get the cheat sheet now.';
        return;
      }

      const originalLabel = submitBtn ? submitBtn.textContent : '';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending…';
      }
      formStatus.classList.add('is-info');
      formStatus.textContent = 'Sending your cheat sheet…';

      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, website }),
        });

        let data = {};
        try {
          data = await res.json();
        } catch {
          data = {};
        }

        if (res.ok && data.ok !== false) {
          formStatus.className = 'form-status caption-1 is-ok';
          formStatus.textContent = `Cheat sheet sent to ${email}. Check your spam folder if you do not see it.`;
          emailForm.reset();
        } else {
          formStatus.className = 'form-status caption-1 is-error';
          formStatus.textContent =
            data.error || 'Could not send right now. Try again or use "Print or save this page as a PDF".';
        }
      } catch {
        formStatus.className = 'form-status caption-1 is-error';
        formStatus.textContent =
          'Network error. Please try again or use "Print or save this page as a PDF".';
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = originalLabel;
        }
      }
    });
  }

  /* ------------------------------------------------------------------------
     Mobile menu
     ------------------------------------------------------------------------ */
  const toggle = document.querySelector('.menu-toggle');
  const menu = document.getElementById('mobile-menu');

  if (toggle && menu) {
    const setMenu = (open) => {
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      menu.classList.toggle('is-open', open);
      document.documentElement.classList.toggle('menu-open', open);
      document.querySelectorAll('main, .site-footer').forEach((el) => { el.inert = open; });
    };
    toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
    document.querySelectorAll('.mobile-menu a, .nav-bar a').forEach((a) => {
      a.addEventListener('click', () => setMenu(false));
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && menu.classList.contains('is-open')) {
        setMenu(false);
        toggle.focus();
      }
    });
    window.matchMedia('(min-width: 960px)').addEventListener('change', (e) => {
      if (e.matches) setMenu(false);
    });
  }

  /* ------------------------------------------------------------------------
     Scroll reveals and current section in the navigation
     ------------------------------------------------------------------------ */
  if ('IntersectionObserver' in window) {
    const revealer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        revealer.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -48px 0px' });

    document.querySelectorAll('.section > .container').forEach((el) => {
      el.classList.add('reveal');
      revealer.observe(el);
    });

    // A thin band near the middle of the screen decides which section is current
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.target.id) return;
        document.querySelectorAll(`.nav-links a[href="#${entry.target.id}"], .mobile-menu a[href="#${entry.target.id}"]`)
          .forEach((a) => {
            if (entry.isIntersecting) a.setAttribute('aria-current', 'true');
            else a.removeAttribute('aria-current');
          });
      });
    }, { rootMargin: '-45% 0px -54% 0px' });

    document.querySelectorAll('main > section[id]').forEach((el) => spy.observe(el));
  }

  /* ------------------------------------------------------------------------
     Tagline: words light up one at a time as the block scrolls up
     ------------------------------------------------------------------------ */
  const tagline = document.querySelector('[data-word-reveal]');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (tagline && !reduceMotion) {
    const words = [];
    const walker = document.createTreeWalker(tagline, NodeFilter.SHOW_TEXT);
    const textNodes = [];
    while (walker.nextNode()) textNodes.push(walker.currentNode);

    textNodes.forEach((node) => {
      const parts = node.textContent.split(/(\s+)/).map((part) => {
        if (!part.trim()) return document.createTextNode(part);
        const span = document.createElement('span');
        span.className = 'word';
        span.textContent = part;
        words.push(span);
        return span;
      });
      node.replaceWith(...parts);
    });

    let lit = 0;
    let queued = false;
    const update = () => {
      queued = false;
      const rect = tagline.getBoundingClientRect();
      const vh = window.innerHeight;
      // Starts when the top passes 80% of the screen, ends when the bottom passes 55%
      const progress = (vh * 0.8 - rect.top) / (rect.height + vh * 0.25);
      const target = Math.round(Math.min(Math.max(progress, 0), 1) * words.length);
      while (lit < target) words[lit++].classList.add('is-lit');
    };
    const onScroll = () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(update);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    update();
  } else if (tagline) {
    tagline.style.opacity = '1';
  }
})();
