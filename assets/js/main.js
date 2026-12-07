/* ==========================================================================
   SCJ Consulting — assets/js/main.js
   Mobile navigation, sticky header state, scroll reveals, contact form.
   No dependencies. Safe to load with `defer`.
   ========================================================================== */
(function () {
  'use strict';

  /* ----------------------------------------------------------------------
     Mobile navigation
     ---------------------------------------------------------------------- */
  var toggle = document.querySelector('.nav__toggle');
  var panel  = document.getElementById('nav-panel');

  if (toggle && panel) {
    toggle.addEventListener('click', function () {
      var open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!open));
      panel.classList.toggle('is-open', !open);
    });

    // Close the panel on Escape, and return focus to the button.
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        toggle.setAttribute('aria-expanded', 'false');
        panel.classList.remove('is-open');
        toggle.focus();
      }
    });

    // Close after following an in-page link on mobile.
    panel.addEventListener('click', function (e) {
      if (e.target.closest('a')) {
        toggle.setAttribute('aria-expanded', 'false');
        panel.classList.remove('is-open');
      }
    });
  }

  /* ----------------------------------------------------------------------
     Sticky header shadow
     ---------------------------------------------------------------------- */
  var header = document.querySelector('.site-header');
  if (header) {
    var onScroll = function () {
      header.classList.toggle('is-stuck', window.scrollY > 8);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ----------------------------------------------------------------------
     Scroll reveals (progressive enhancement)
     ---------------------------------------------------------------------- */
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var revealables = document.querySelectorAll('.reveal');

  if (revealables.length) {
    if (reduced || !('IntersectionObserver' in window)) {
      revealables.forEach(function (el) { el.classList.add('is-in'); });
    } else {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            io.unobserve(entry.target);
          }
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });

      revealables.forEach(function (el, i) {
        el.style.transitionDelay = Math.min(i % 4, 3) * 70 + 'ms';
        io.observe(el);
      });
    }
  }

  /* ----------------------------------------------------------------------
     Current year in footer
     ---------------------------------------------------------------------- */
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });

  /* ----------------------------------------------------------------------
     Contact form: validation + submission
     ---------------------------------------------------------------------- */
  var form = document.getElementById('inquiry-form');
  if (!form) return;

  var status = document.getElementById('form-status');

  var rules = {
    name:    { label: 'your name',        test: function (v) { return v.trim().length >= 2; },
               msg: 'Please enter your name.' },
    company: { label: 'your company',     test: function (v) { return v.trim().length >= 2; },
               msg: 'Please enter your company name.' },
    email:   { label: 'your email',       test: function (v) { return /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/.test(v.trim()); },
               msg: 'Please enter a valid email address.' },
    phone:   { label: 'your phone number',test: function (v) { return v.trim() === '' || v.replace(/\D/g, '').length >= 7; },
               msg: 'Please enter a valid phone number, or leave this blank.' },
    message: { label: 'a project description', test: function (v) { return v.trim().length >= 10; },
               msg: 'Please describe your project or equipment issue (at least 10 characters).' }
  };

  function fieldError(input) {
    return document.getElementById(input.name + '-error');
  }

  function validateField(input) {
    var rule = rules[input.name];
    if (!rule) return true;

    var ok = rule.test(input.value);
    var err = fieldError(input);

    input.setAttribute('aria-invalid', ok ? 'false' : 'true');
    if (err) {
      err.textContent = ok ? '' : rule.msg;
      err.classList.toggle('is-visible', !ok);
    }
    return ok;
  }

  // Validate on blur; clear the error as soon as the field becomes valid.
  Object.keys(rules).forEach(function (name) {
    var input = form.elements[name];
    if (!input) return;
    input.addEventListener('blur', function () { validateField(input); });
    input.addEventListener('input', function () {
      if (input.getAttribute('aria-invalid') === 'true') validateField(input);
    });
  });

  function setStatus(kind, text) {
    if (!status) return;
    status.className = 'form__status is-visible form__status--' + kind;
    status.textContent = text;
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    // Honeypot: a filled hidden field means a bot. Pretend success, send nothing.
    if (form.elements['company_website'] && form.elements['company_website'].value) {
      setStatus('ok', 'Thank you — your inquiry has been received.');
      form.reset();
      return;
    }

    var firstInvalid = null;
    Object.keys(rules).forEach(function (name) {
      var input = form.elements[name];
      if (!input) return;
      if (!validateField(input) && !firstInvalid) firstInvalid = input;
    });

    if (firstInvalid) {
      setStatus('err', 'Please correct the highlighted fields and try again.');
      firstInvalid.focus();
      return;
    }

    var endpoint = form.getAttribute('action') || '';
    var submitBtn = form.querySelector('[type="submit"]');
    var originalLabel = submitBtn ? submitBtn.textContent : '';

    // No endpoint configured yet — fall back to the visitor's email client
    // so no inquiry is ever silently lost. See DEPLOYMENT.md, "Contact form".
    if (!endpoint || endpoint.indexOf('REPLACE_WITH') !== -1) {
      var to = form.dataset.fallbackEmail || 'issa.mustaklem@me.com';
      var subject = 'Consultation inquiry — ' + (form.elements.company.value || form.elements.name.value);
      var body =
        'Name: ' + form.elements.name.value + '\n' +
        'Company: ' + form.elements.company.value + '\n' +
        'Email: ' + form.elements.email.value + '\n' +
        'Phone: ' + (form.elements.phone ? form.elements.phone.value : '') + '\n\n' +
        'Project description:\n' + form.elements.message.value;

      window.location.href = 'mailto:' + to +
        '?subject=' + encodeURIComponent(subject) +
        '&body=' + encodeURIComponent(body);

      setStatus('ok', 'Opening your email program so you can send this inquiry. If nothing opens, email ' + to + ' directly.');
      return;
    }

    if (submitBtn) { submitBtn.disabled = true; submitBtn.textContent = 'Sending…'; }

    fetch(endpoint, {
      method: 'POST',
      headers: { 'Accept': 'application/json' },
      body: new FormData(form)
    })
      .then(function (res) {
        if (!res.ok) throw new Error('Request failed with status ' + res.status);
        form.reset();
        setStatus('ok', 'Thank you — your inquiry has been received. We will respond shortly.');
      })
      .catch(function () {
        setStatus('err', 'Sorry, the message could not be sent. Please email issa.mustaklem@me.com or call 317-555-4430.');
      })
      .then(function () {
        if (submitBtn) { submitBtn.disabled = false; submitBtn.textContent = originalLabel; }
      });
  });
})();
