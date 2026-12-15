/* Admin console: the shell's script, the same on every admin screen with the menu (A2 to A10). Load it after proto.js
   and before the screen's own script.
   - Under 900px wide, the Menu button opens and closes the links.
   - The menu's badges: the work waiting on Companion review (A5), Payouts (A6) and Refunds (A7), counted as those
     screens count it, and SOS on Trips while an SOS is open. They follow the demo in other tabs by themselves. A screen
     that changes the work waiting calls Admin.refresh() after it renders.
   - Admin.waiting() gives the counts (A2's cards show them). Admin.liveChip() and Admin.tone() give Mrs Lee's trip its
     status chip and give a row or card its tone, as every admin screen shows them. */
(function () {
  'use strict';
  function byId(id) { return document.getElementById(id); }

  /* The menu: under 900px wide, the Menu button opens and closes the links. Escape closes them and goes back to the
     button. The links lie over the page, so they also close when focus or a click goes outside them (focus must
     never sit hidden under the open menu), and when the window gets wide enough for the sidebar. */
  (function () {
    var shell = byId('shell');
    var button = byId('menu-button');
    var side = byId('console-side');
    if (!shell || !button || !side) { return; }
    function isOpen() { return shell.classList.contains('menu-open'); }
    function setOpen(open) {
      shell.classList.toggle('menu-open', open);
      button.setAttribute('aria-expanded', String(open));
    }
    function outside(target) { return !side.contains(target) && !button.contains(target); }
    button.addEventListener('click', function () { setOpen(!isOpen()); });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && isOpen()) { setOpen(false); button.focus(); }
    });
    document.addEventListener('focusin', function (event) { if (isOpen() && outside(event.target)) { setOpen(false); } });
    document.addEventListener('click', function (event) { if (isOpen() && outside(event.target)) { setOpen(false); } });
    var wide = window.matchMedia('(min-width: 900px)');
    function onWidth() { if (wide.matches && isOpen()) { setOpen(false); } }
    if (wide.addEventListener) { wide.addEventListener('change', onWidth); } else { wide.addListener(onWidth); }
  })();

  function at(day, hour, minute) { return new Date(Date.UTC(2027, 3, day, hour, minute)); }

  /* Companion review (A5): applicants without a decision, with an application sent on Apply (C1). */
  function applicationsWaiting() {
    var decided = Proto.admin().applicants || {};
    var keys = ['tan', 'muthu'];
    if (Proto.companion().application) { keys.push('c1'); }
    return keys.filter(function (key) { return !decided[key]; }).length;
  }

  /* Payouts (A6): jobs whose release checks are done (Proto.releasable) and that no admin has approved yet. A6's
     other jobs are already approved or paid. Mrs Lee's job today follows the shared demo, as on A6. */
  var PAYOUTS = [
    { id: 'tan12', checkIn: at(12, 9, 1), checkOut: at(12, 12, 2), report: at(12, 12, 15), confirmed: at(12, 14, 40) },
    { id: 'siti12', checkIn: at(12, 8, 58), checkOut: at(12, 13, 0), report: at(12, 13, 12), confirmed: at(12, 15, 5) },
    { id: 'gopal09', checkIn: at(9, 14, 0), checkOut: at(9, 15, 58), report: at(9, 16, 10), confirmed: null },
    { id: 'khoo', checkIn: at(13, 8, 1), checkOut: at(13, 9, 58), report: at(13, 10, 6), confirmed: null },
    { id: 'apr13', live: true }
  ];
  function payoutsReady() {
    var approved = Proto.admin().payouts || {};
    var now = at(13, 0, Proto.demoNow());
    var live = Proto.liveTrip();
    return PAYOUTS.filter(function (job) {
      if (approved[job.id]) { return false; }
      if (job.live) {
        if (!live.checkedIn || live.cancelled) { return false; }
        job = { checkIn: at(13, 9, 2), checkOut: live.checkedOut ? at(13, 13, 0) : null,
          report: live.reported ? at(13, 13, 10) : null, confirmed: live.answer === 'confirmed' ? at(13, 13, 32) : null };
      }
      return Proto.releasable(job.checkIn, job.checkOut, job.report, job.confirmed, now);
    }).length;
  }

  /* Refunds (A7): Mr Gopal Nair's 16 Apr trip, and Mrs Lee's trips the family cancels on Cancel booking (F9),
     until an admin approves them. Mrs Devi Raman's refund is already approved. */
  function refundsWaiting() {
    var cancelled = Proto.draft().cancelled || {};
    var approved = Proto.admin().refunds || {};
    var ids = ['gopal16'];
    if (cancelled.apr13) { ids.push('apr13'); }
    if (cancelled.apr27) { ids.push('apr27'); }
    return ids.filter(function (id) { return !approved[id]; }).length;
  }

  function waiting() {
    return { review: applicationsWaiting(), payouts: payoutsReady(), refunds: refundsWaiting(), sos: !!Proto.load().sos };
  }

  function badge(id, count) {
    var el = byId(id);
    if (!el) { return; }
    el.hidden = !count;
    el.innerHTML = count + '<span class="visually-hidden"> waiting</span>';
  }
  /* Sets the menu's badges and returns the counts. */
  function refresh() {
    var w = waiting();
    badge('nav-review', w.review);
    badge('nav-payouts', w.payouts);
    badge('nav-refunds', w.refunds);
    if (byId('nav-sos')) { byId('nav-sos').hidden = !w.sos; }
    return w;
  }

  /* Mrs Lee's trip today as a status chip, [kind, icon, words] for Proto.chip: as Proto.liveStatus, but blue ('live')
     while the trip is under way and grey ('off') once the family has cancelled it. Red is for the SOS only. */
  function liveChip(trip) {
    var chip = Proto.liveStatus(trip).slice();
    if (trip.cancelled) { chip[0] = 'off'; } else if (trip.step > 0 && trip.step < 6) { chip[0] = 'live'; }
    return chip;
  }
  /* The tone of a row or card (its data-tone, the colour of its left edge) from its chip's kind. */
  var TONES = { '': 'base', live: 'live', warning: 'attn', success: 'done', off: 'off', sos: 'sos' };
  function tone(kind) { return TONES[kind] || 'base'; }

  window.Admin = { waiting: waiting, refresh: refresh, liveChip: liveChip, tone: tone };
  refresh();
  Proto.onChange(refresh);
})();
