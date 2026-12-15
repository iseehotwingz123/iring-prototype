/* The phone frame. On a computer, the family and companion screens show inside a drawn phone (phone.html). On a
   phone they fill the screen, as before. Every family and companion screen loads this in its <head>.

   - On a computer (see onComputer below): the screen opens inside phone.html instead.
     ?frame=0 on any phone screen turns this off for the browser tab, and ?frame=1 turns it back on.
   - Inside the phone: the page's scrollbar is hidden (phones use overlay scrollbars). The page tells phone.html which
     screen it is, its title and its colours. Links to the website, the admin console and the index open in the
     whole window.

   phone.html and the screen talk only through postMessage: opened from the file system, they can't read each other's
   pages. */
(function () {
  'use strict';

  var FRAME = '(min-width: 700px) and (any-pointer: fine) and (any-hover: hover)';
  var SCREEN = /^(family|companion)\/[a-z0-9-]+\.html(\?[A-Za-z0-9=&_-]*)?$/;
  var NO_FRAME = 'iring-noframe';

  /* A computer: a window at least 700px wide, a mouse or trackpad (a fine pointer that can hover), and a screen at
     least 500px on its short side. Some phones report a fine pointer too (a stylus, or a mouse plugged in), and
     turned sideways they are more than 700px wide, but browsers don't count a stylus as able to hover, and no phone's
     screen is 500px on its short side. phone.html uses the same test. */
  function onComputer() {
    return !!window.matchMedia && window.matchMedia(FRAME).matches && Math.min(screen.width, screen.height) >= 500;
  }

  var root = document.documentElement;
  var parts = location.pathname.split('/');
  var file = parts.pop();
  var folder = parts.pop();

  /* This screen as phone.html names it: its folder, file and query, without frame=. */
  function screenPath() {
    var query = new URLSearchParams(location.search);
    query.delete('frame');
    query = query.toString();
    return folder + '/' + file + (query ? '?' + query : '');
  }

  var framed = true;
  try { framed = window.self !== window.top; } catch (e) { /* a frame we can't see out of */ }

  if (!framed) {
    var asked = new URLSearchParams(location.search).get('frame');
    try {
      if (asked === '0') { sessionStorage.setItem(NO_FRAME, '1'); }
      if (asked === '1') { sessionStorage.removeItem(NO_FRAME); }
    } catch (e) { /* storage blocked */ }

    var optedOut = function () {
      if (asked === '0') { return true; }
      try { return sessionStorage.getItem(NO_FRAME) === '1'; } catch (e) { return false; }
    };

    var openInPhone = function () {
      var path = screenPath();
      if (optedOut() || !SCREEN.test(path) || !onComputer()) { return; }
      root.style.visibility = 'hidden'; /* no flash of the page before the phone opens */
      location.replace('../phone.html#' + path);
    };

    openInPhone();
    /* Back or forward to a page the browser kept: the window may be wider now. */
    window.addEventListener('pageshow', function (event) { if (event.persisted) { openInPhone(); } });
    return;
  }

  /* Inside the phone. */
  root.classList.add('in-phone');
  var style = document.createElement('style');
  style.textContent = 'html.in-phone, html.in-phone body { scrollbar-width: none; }\n' +
    'html.in-phone::-webkit-scrollbar, html.in-phone body::-webkit-scrollbar { display: none; }';
  document.head.appendChild(style);

  /* An element's background colour, or '' if it has none. */
  function background(el) {
    if (!el) { return ''; }
    var colour = getComputedStyle(el).backgroundColor;
    return !colour || colour === 'transparent' || /^rgba\(.*,\s*0\)$/.test(colour) ? '' : colour;
  }

  function tell() {
    var body = document.body;
    var fallback = background(root) || 'rgb(255, 255, 255)';
    window.parent.postMessage({
      type: 'iring-phone',
      path: screenPath(),
      title: document.title,
      top: background(document.querySelector('header')) || background(body) || fallback,
      bottom: background(body) || fallback
    }, '*');
  }

  document.addEventListener('DOMContentLoaded', tell);
  window.addEventListener('pageshow', tell); /* after load, and after back or forward */

  /* Some screens change their title as you go (F9 after cancelling): phone.html follows. */
  var title = document.querySelector('title');
  if (title && window.MutationObserver) {
    new MutationObserver(tell).observe(title, { childList: true, characterData: true, subtree: true });
  }

  /* Links to pages that aren't phone screens (the index, the website, the admin console) open in the whole window.
     tel:, mailto:, # links and links that open a new tab work as before. */
  document.addEventListener('click', function (event) {
    var link = event.target.closest ? event.target.closest('a[href]') : null;
    if (!link || link.target === '_blank' || link.getAttribute('href').charAt(0) === '#') { return; }
    var url = new URL(link.href, location.href);
    if (url.protocol !== 'http:' && url.protocol !== 'https:' && url.protocol !== 'file:') { return; }
    var phoneScreen = url.protocol === location.protocol && url.host === location.host &&
      /\/(family|companion)\/[a-z0-9-]+\.html$/.test(url.pathname);
    if (!phoneScreen) { link.target = '_top'; }
  }, true);
})();
