/* Prototype helpers only: icons, modals, toasts and a tiny demo state. No real logic. */
(function () {
  'use strict';

  var ICONS = {
    phone: 'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2',
    chat: 'M3 20l1.3-3.9A8 8 0 1 1 8 19.6L3 20',
    check: 'M5 12.5l4.5 4.5L19 7',
    shield: 'M12 3l7.5 3v5.5c0 4.5-3 8-7.5 9.5-4.5-1.5-7.5-5-7.5-9.5V6L12 3M9 12l2.2 2.2L15.5 10',
    info: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M12 11v5M12 8h.01',
    alert: 'M12 4l9 16H3L12 4M12 10v4M12 17h.01',
    pin: 'M12 21s-7-5.7-7-11a7 7 0 0 1 14 0c0 5.3-7 11-7 11M12 7.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5',
    file: 'M14 3H6v18h12V7l-4-4M14 3v4h4M9 13h6M9 17h6',
    backup: 'M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6M3 20a6 6 0 0 1 12 0M16 5.5a3 3 0 0 1 0 5.5M18 14.5a6 6 0 0 1 3 5.5',
    arrow: 'M4 12h16M14 6l6 6-6 6',
    chevron: 'M9 6l6 6-6 6',
    x: 'M6 6l12 12M18 6L6 18',
    plus: 'M12 5v14M5 12h14',
    clock: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M12 7v5l3 2',
    calendar: 'M5 5h14a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1M4 10h16M8 3v4M16 3v4',
    home: 'M3 11l9-8 9 8M5 9.5V20h14V9.5M10 20v-6h4v6',
    hospital: 'M4 21V7l8-4 8 4v14M2 21h20M12 8v6M9 11h6M10 21v-4h4v4',
    car: 'M5 17H3v-5l2-5h14l2 5v5h-2M7 15a2 2 0 1 0 0 4 2 2 0 0 0 0-4M17 15a2 2 0 1 0 0 4 2 2 0 0 0 0-4M9 17h6M3 12h18',
    user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8M4 21a8 8 0 0 1 16 0',
    mail: 'M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1M3 7l9 6 9-6',
    card: 'M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1M3 10h18M7 15h3',
    money: 'M3 7h18v10H3V7M12 9.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5M6.5 10v4M17.5 10v4',
    lock: 'M6 11h12a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-8a1 1 0 0 1 1-1M8 11V7a4 4 0 0 1 8 0v4',
    heart: 'M12 20s-8-5-8-11a4 4 0 0 1 8-1.5A4 4 0 0 1 20 9c0 6-8 11-8 11',
    question: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6v.6M12 17h.01',
    globe: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M3 12h18M12 3c2.5 2.5 3.5 6 3.5 9s-1 6.5-3.5 9c-2.5-2.5-3.5-6-3.5-9s1-6.5 3.5-9',
    camera: 'M4 7h3l2-3h6l2 3h3a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1M12 10a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7',
    upload: 'M12 16V4M7 9l5-5 5 5M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3',
    download: 'M12 4v12M7 11l5 5 5-5M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3',
    bell: 'M6 16v-5a6 6 0 0 1 12 0v5l2 2H4l2-2M10 21h4',
    search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14M20 20l-4-4',
    edit: 'M4 20h4L19 9l-4-4L4 16v4M13.5 6.5l4 4',
    menu: 'M4 6h16M4 12h16M4 18h16',
    eye: 'M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6',
    logout: 'M9 4H6a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h3M16 17l5-5-5-5M21 12H9'
  };

  function drawIcons(root) {
    root.querySelectorAll('[data-icon]').forEach(function (el) {
      var path = ICONS[el.dataset.icon];
      if (!path) { console.warn('Unknown icon: ' + el.dataset.icon); return; }
      el.outerHTML = '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" ' +
        'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + path + '"/></svg>';
    });
  }

  /* The steps of a trip, as the family and the office see them. */
  var STEPS = ['Companion assigned', 'On the way', 'Picked up', 'At hospital', 'In consultation', 'Heading home', 'Home'];

  /* Demo state is shared between the sample screens. A ?step= or ?sos= in the address wins. */
  var KEY = 'iring-demo';
  var fresh = { step: 2, sos: false };

  var memory = { step: fresh.step, sos: fresh.sos };

  function load() {
    try { Object.assign(memory, JSON.parse(localStorage.getItem(KEY)) || {}); } catch (e) { /* storage blocked */ }
    return { step: memory.step, sos: memory.sos };
  }

  function save(state) {
    memory = { step: state.step, sos: state.sos };
    try { localStorage.setItem(KEY, JSON.stringify(memory)); } catch (e) { /* storage blocked */ }
  }

  /* The address is applied once, so later updates from the other screen still show. */
  (function () {
    var query = new URLSearchParams(location.search);
    if (!query.has('step') && !query.has('sos')) { return; }
    var state = load();
    if (query.has('step')) { state.step = Math.min(6, Math.max(0, parseInt(query.get('step'), 10) || 0)); }
    if (query.has('sos')) { state.sos = query.get('sos') === '1'; }
    save(state);
  })();

  // One live region, made at load, so screen readers announce every message.
  // The text is set a moment after clearing it, so a repeated message is read again.
  var toastEl, toastShow, toastHide;
  function toastRegion() {
    if (!toastEl) {
      toastEl = document.createElement('div');
      toastEl.className = 'toast';
      toastEl.setAttribute('role', 'status');
      document.body.appendChild(toastEl);
    }
    return toastEl;
  }
  function toast(message) {
    var el = toastRegion();
    clearTimeout(toastShow);
    clearTimeout(toastHide);
    el.textContent = '';
    toastShow = setTimeout(function () {
      el.textContent = message;
      toastHide = setTimeout(function () { el.textContent = ''; }, 6000);
    }, 50);
  }
  if (document.body) { toastRegion(); } else { document.addEventListener('DOMContentLoaded', toastRegion); }

  document.addEventListener('click', function (event) {
    var soon = event.target.closest('[data-soon]');
    if (soon) {
      event.preventDefault();
      toast(soon.dataset.soon + ': not in this sample yet.');
    }
  });

  /* Forms: the checks every prototype form uses (P5 and the family screens). options.checks maps the id of each
     field to check, in page order, to a function that returns an error message, or '' when the field is fine.
     Each of those fields needs an empty <p class="error" id="ID-error" hidden></p>. A check on a <fieldset>
     covers its radio buttons or checkboxes. Nothing is sent anywhere: options.onValid says what happens next. */
  function form(formEl, options) {
    var checks = options.checks;
    var ids = Object.keys(checks);
    var live = options.live;
    if (!live) {
      live = document.createElement('p');
      live.className = 'visually-hidden';
      live.setAttribute('role', 'status');
      formEl.insertBefore(live, formEl.firstChild);
    }

    /* Keep each field's own description (its hint) so an error can be added to it and removed again. */
    var hints = {};
    ids.forEach(function (id) {
      hints[id] = document.getElementById(id).getAttribute('aria-describedby') || '';
    });

    /* The controls an error marks: the field itself, or the choices in a group. */
    function controls(field) {
      if (field.tagName !== 'FIELDSET') { return [field]; }
      return Array.prototype.slice.call(field.querySelectorAll('input[type="radio"], input[type="checkbox"]'));
    }

    function showError(field, message) {
      var error = document.getElementById(field.id + '-error');
      var icon = document.createElement('i');
      var text = document.createElement('span');
      icon.setAttribute('data-icon', 'alert');
      text.textContent = message;
      error.textContent = '';
      error.appendChild(icon);
      error.appendChild(text);
      drawIcons(error);
      error.hidden = false;
      controls(field).forEach(function (control) { control.setAttribute('aria-invalid', 'true'); });
      field.setAttribute('aria-describedby', (hints[field.id] + ' ' + error.id).trim());
    }

    function clearError(field) {
      var error = document.getElementById(field.id + '-error');
      error.hidden = true;
      error.textContent = '';
      controls(field).forEach(function (control) { control.removeAttribute('aria-invalid'); });
      if (hints[field.id]) {
        field.setAttribute('aria-describedby', hints[field.id]);
      } else {
        field.removeAttribute('aria-describedby');
      }
    }

    /* Say a message to screen readers. Clearing first makes a repeated message count as new. */
    function announce(message) {
      live.textContent = '';
      setTimeout(function () { live.textContent = message; }, 50);
    }

    /* The checked field a control belongs to: itself, or the group around it. */
    function fieldOf(control) {
      if (ids.indexOf(control.id) !== -1) { return control; }
      var group = control.closest('fieldset');
      return group && ids.indexOf(group.id) !== -1 ? group : null;
    }

    /* Where focus goes for a field with a problem: the field, or the first choice on show in a group. */
    function focusTarget(field) {
      var shown = controls(field).filter(function (control) { return control.offsetParent !== null; });
      return shown[0] || field;
    }

    /* A field's error goes as soon as the person edits it. */
    function onEdit(event) {
      var field = fieldOf(event.target);
      if (field && !document.getElementById(field.id + '-error').hidden) { clearError(field); }
      live.textContent = '';
    }
    formEl.addEventListener('input', onEdit);
    formEl.addEventListener('change', onEdit);

    formEl.addEventListener('submit', function (event) {
      event.preventDefault();
      var firstProblem = null;
      var firstMessage = '';
      ids.forEach(function (id) {
        var field = document.getElementById(id);
        var message = checks[id](field);
        if (message) {
          showError(field, message);
          if (!firstProblem) { firstProblem = field; firstMessage = message; }
        } else {
          clearError(field);
        }
      });
      if (firstProblem) {
        /* Moving focus reads out the field and its error. If the person is already on that field
           (they pressed Enter in it), focus can't move, so the error is said out loud instead. */
        var target = focusTarget(firstProblem);
        if (document.activeElement === target) {
          announce(firstMessage);
        } else {
          target.focus();
        }
        return;
      }
      live.textContent = '';
      options.onValid();
    });

    return {
      showError: showError,
      clearError: clearError,
      reset: function () {
        ids.forEach(function (id) { clearError(document.getElementById(id)); });
        live.textContent = '';
      }
    };
  }

  /* Dialogs: a native <dialog class="dialog">. showModal() keeps focus inside it, and Escape closes it.
     Buttons inside with data-close close it. Focus then goes back to the button that opened it
     (pass it as `from`: some browsers don't focus a button when it's clicked), or to the element given to close(). */
  function dialog(el, from) {
    var opener = from || document.activeElement;
    var focusTo = null;
    function finish() {
      el.removeEventListener('click', onClick);
      el.removeEventListener('close', onClose);
      var to = focusTo || opener;
      if (to && to.focus && document.activeElement !== to) { to.focus(); }
    }
    function onClick(event) {
      if (event.target.closest('[data-close]')) { el.close(); finish(); }
    }
    function onClose() {
      if (!el.open) { finish(); } /* Escape. A late event from an earlier close is ignored once it's open again. */
    }
    if (el.open) { return { close: function () { el.close(); } }; }
    el.addEventListener('click', onClick);
    el.addEventListener('close', onClose);
    el.showModal();
    return { close: function (target) { focusTo = target || null; el.close(); finish(); } };
  }

  /* What testers type or decide stays in this browser, one key for each app, so later screens can show it.
     Nothing is sent anywhere, and "Restart the demo" clears both keys. keep(key) reads one; keep(key, part) adds to it. */
  function keep(key, part) {
    var all = {};
    try { all = JSON.parse(localStorage.getItem(key)) || {}; } catch (e) { /* storage blocked */ }
    if (part) {
      Object.assign(all, part);
      try { localStorage.setItem(key, JSON.stringify(all)); } catch (e) { /* storage blocked */ }
    }
    return all;
  }
  function forget(key) {
    try { localStorage.removeItem(key); } catch (e) { /* storage blocked */ }
  }

  /* The family screens keep what the family types (F1 to F3) and what they decide (F7, F9).
     Proto.draft() reads it; Proto.draft({ trip: {...} }) adds to it. */
  var DRAFT = 'iring-family';
  function draft(part) { return keep(DRAFT, part); }
  function clearDraft() { forget(DRAFT); }

  /* The companion screens keep what the companion does: the application (C1), taking or declining Mrs Lee's job (C3),
     the check-in (C4), and the check-out and visit report (C6). Proto.companion() reads it; Proto.companion({...}) adds to it. */
  var COMPANION = 'iring-companion';
  function companion(part) { return keep(COMPANION, part); }

  /* The admin console keeps what the admin does on A1 to A10: trips assigned, applicants approved or rejected, payouts
     and refunds approved, website drafts, settings, and the audit rows these add. Proto.admin() reads it;
     Proto.admin({...}) adds to it. */
  var ADMIN = 'iring-admin';
  function admin(part) { return keep(ADMIN, part); }

  /* The admin's clock in the demo, in minutes after midnight on Tue 13 Apr 2027: 5 minutes after the latest thing that
     happened in the shared demo. That's the trip's step (8:15 am before it starts, then 8:35 am, 9:02 am, 9:31 am,
     10:05 am, 12:20 pm and 1:00 pm), the SOS at 10:12 am, the visit report at 1:10 pm and the family's answer at 1:32 pm. */
  var STEP_MINUTES = [495, 515, 542, 571, 605, 740, 780];
  function demoNow() {
    var state = load();
    var latest = STEP_MINUTES[state.step];
    if (state.sos) { latest = Math.max(latest, 612); }
    if (state.step === 6 && (companion().report || draft().report)) { latest = Math.max(latest, 790); }
    if (state.step === 6 && draft().report) { latest = Math.max(latest, 812); }
    return latest + 5;
  }

  /* Every admin action and money movement adds a row to the audit log: who, what, when, and the old and new values.
     Rows are only ever added, never changed or removed. Proto.audit({ type, action, record, from, to, trip }) adds a
     row for the admin signed in to the demo, at least a minute after the last one, and returns it.
     Never put IC numbers, bank account numbers, health notes, codes or passwords in a row. */
  var ADMIN_USER = { name: 'Nadia Tan', role: 'Superadmin' };
  function audit(row) {
    var log = admin().audit || [];
    var last = log.length ? log[log.length - 1].at : 0;
    var entry = Object.assign({ at: Math.max(demoNow(), last + 1), who: ADMIN_USER.name, role: ADMIN_USER.role }, row);
    log.push(entry);
    admin({ audit: log });
    return entry;
  }
  /* A time on the demo's clock, such as 817, as "Tue 13 Apr 2027, 1:37 pm". */
  function demoTime(minutes) {
    return 'Tue 13 Apr 2027, ' + formatTime(Math.floor(minutes / 60) + ':' + (minutes % 60));
  }

  /* Mrs Lee's trip on Tue 13 Apr, as the admin screens show it: the shared step and SOS, whether the family cancelled
     it (F9), the check-out and visit report (C6) and the family's answer to the report (F7). As on the companion
     screens, an answer from the family counts as a sent report. */
  function liveTrip() {
    var state = load();
    var me = companion();
    var family = draft();
    var reported = state.step === 6 && (!!me.report || !!family.report);
    return {
      step: state.step,
      sos: state.sos,
      cancelled: !!(family.cancelled || {}).apr13,
      checkedIn: state.step >= 2,
      checkedOut: state.step === 6 && (!!me.checkOut || reported),
      reported: reported,
      answer: reported ? (family.report || '') : ''
    };
  }

  /* That trip's status for a chip: [kind, icon, words]. */
  function liveStatus(trip) {
    if (trip.cancelled) { return ['danger', 'x', 'Cancelled by the family']; }
    if (trip.step < 6) { return ['', '', STEPS[trip.step]]; }
    if (trip.answer === 'confirmed') { return ['success', 'check', 'Home, report confirmed']; }
    if (trip.answer === 'problem') { return ['warning', 'alert', 'Home, problem reported']; }
    return trip.reported ? ['success', 'check', 'Home, report sent'] : ['', '', 'Home'];
  }

  /* Sets a status chip: its kind ('success', 'warning', 'danger', or '' for plain), an icon name or '', and the words. */
  function chip(el, kind, icon, text) {
    el.className = 'chip' + (kind ? ' chip-' + kind : '');
    el.textContent = '';
    if (icon) {
      var i = document.createElement('i');
      i.setAttribute('data-icon', icon);
      el.appendChild(i);
      el.appendChild(document.createTextNode(' '));
    }
    el.appendChild(document.createTextNode(text));
    drawIcons(el);
  }

  /* An IC or bank account number, masked, as HTML: only the last 4 numbers show, as in "******-**-1234".
     The prototype only ever has the last 4. Screen readers hear "ending 1234". */
  function masked(kind, last4) {
    return '<span aria-hidden="true">' + (kind === 'ic' ? '******-**-' : '******') + '</span>' +
      '<span class="visually-hidden">ending </span>' + last4;
  }

  /* A phone number check for forms: '' when it looks like a phone number, or what's wrong with it.
     The page says what to do when the field is empty. */
  function phoneProblem(value) {
    if (/[^\d\s()+-]/.test(value)) { return 'Use only numbers, spaces and dashes.'; }
    var digits = value.replace(/\D/g, '').length;
    if (digits < 9) { return 'This number looks too short.'; }
    if (digits > 15) { return 'This number looks too long.'; }
    return '';
  }

  var DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  var MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  /* "2027-04-13", from a date field, as "Tue 13 Apr 2027". */
  function formatDate(value) {
    var p = value.split('-').map(Number);
    var day = new Date(Date.UTC(p[0], p[1] - 1, p[2])).getUTCDay();
    return DAYS[day] + ' ' + p[2] + ' ' + MONTHS[p[1] - 1] + ' ' + p[0];
  }

  /* "09:00", from a time field, as "9:00 am". */
  function formatTime(value) {
    var p = value.split(':').map(Number);
    return ((p[0] + 11) % 12 + 1) + ':' + (p[1] < 10 ? '0' : '') + p[1] + (p[0] < 12 ? ' am' : ' pm');
  }

  /* Amounts are whole sen, as in the PHP code: 16000 is "RM160.00". */
  function money(sen) {
    var cents = sen % 100;
    return 'RM' + String(Math.floor(sen / 100)).replace(/\B(?=(\d{3})+(?!\d))/g, ',') + '.' + (cents < 10 ? '0' : '') + cents;
  }

  /* The planned standard price, in one place, as the PHP keeps prices in configuration. */
  var price = { hourSen: 4000, minHours: 2 };

  /* The refund, as in src/Domain/RefundPolicy.php: in full at 24 hours or more before the start,
     50% at less than 24 hours, with an odd sen going to the family. (A no-show is always in full.) */
  function refund(paidSen, lessThan24Hours) {
    return lessThan24Hours ? paidSen - Math.floor(paidSen / 2) : paidSen;
  }

  /* The split of a job's price, as in src/Domain/JobPayout.php: the platform's commission is 25%, the companion's share
     is the rest, and PERKESO takes 1.25% of that share. Each part rounds half up to the nearest sen.
     Proto.payout(16000) gives { price: 16000, commission: 4000, share: 12000, perkeso: 150, takeHome: 11850 }.
     Settings (A10) passes other rates, in basis points, to show what a change would do: { commissionBps, perkesoBps }. */
  var split = { commissionBps: 2500, perkesoBps: 125 };
  function percentage(sen, bps) { return Math.floor((sen * bps + 5000) / 10000); }
  function payout(priceSen, rates) {
    var r = rates || split;
    var commission = percentage(priceSen, r.commissionBps);
    var share = priceSen - commission;
    var perkeso = percentage(share, r.perkesoBps);
    return { price: priceSen, commission: commission, share: share, perkeso: perkeso, takeHome: share - perkeso };
  }

  /* Whether a job's payout can go to an admin for approval, as in src/Domain/PayoutRelease.php: it needs a check-in,
     a check-out (not before the check-in) and a visit report, then the family's confirmation, or 24 hours after the
     report. Each time is a Date, or null if it hasn't happened. An admin still approves every payout. */
  var AUTO_CONFIRM_MS = 24 * 60 * 60 * 1000;
  function releasable(checkedIn, checkedOut, reported, confirmed, now) {
    if (!checkedIn || !checkedOut || !reported) { return false; }
    if (checkedOut < checkedIn) { return false; }
    if (confirmed) { return true; }
    return now - reported >= AUTO_CONFIRM_MS;
  }

  drawIcons(document);

  window.Proto = {
    icons: Object.keys(ICONS),
    steps: STEPS,
    load: load,
    save: save,
    reset: function () {
      save({ step: fresh.step, sos: fresh.sos });
      clearDraft();
      forget(COMPANION);
      forget(ADMIN);
    },
    toast: toast,
    drawIcons: drawIcons,
    /* Runs callback when another tab changes the demo: the trip's step or SOS, or what the family, companion or admin did. */
    onChange: function (callback) {
      window.addEventListener('storage', function (e) {
        if (e.key === null || [KEY, DRAFT, COMPANION, ADMIN].indexOf(e.key) !== -1) { callback(); }
      });
    },
    form: form,
    dialog: dialog,
    draft: draft,
    clearDraft: clearDraft,
    companion: companion,
    admin: admin,
    adminUser: ADMIN_USER,
    audit: audit,
    demoNow: demoNow,
    demoTime: demoTime,
    liveTrip: liveTrip,
    liveStatus: liveStatus,
    chip: chip,
    masked: masked,
    phoneProblem: phoneProblem,
    formatDate: formatDate,
    formatTime: formatTime,
    money: money,
    price: price,
    split: split,
    refund: refund,
    payout: payout,
    releasable: releasable
  };
})();
