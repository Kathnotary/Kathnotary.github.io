/* Kath Notary site script: menu, holiday special end date, analytics hooks. */
(function () {
  /* ---------- Google Analytics 4 ----------
     Paste your measurement ID (it starts with "G-") between the quotes to switch analytics on.
     Leave it empty and no analytics code is loaded. */
  var GA_ID = 'G-DBWKC05ET2';

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.knTrack = function (name, params) { if (GA_ID) gtag('event', name, params || {}); };
  if (GA_ID) {
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(s);
    gtag('js', new Date());
    gtag('config', GA_ID);
  }

  /* Click tracking: phone, WhatsApp, email, video booking link. A click on the booking
     link is NOT a completed booking; completed bookings are counted in Google Calendar. */
  document.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('a') : null;
    if (!a) return;
    var h = a.getAttribute('href') || '';
    if (h.indexOf('tel:') === 0 || h.indexOf('sms:') === 0) knTrack('phone_click', { link_url: h });
    else if (h.indexOf('wa.me') > -1) knTrack('whatsapp_click', { link_url: h });
    else if (h.indexOf('mailto:') === 0) knTrack('email_click', { link_url: h });
    else if (h.indexOf('calendar.app.google') > -1) knTrack('booking_link_click', { link_url: h });
  });

  /* ---------- Holiday special ----------
     Ends at 11:59 p.m. Toronto time on January 30, 2027. The cut-off is one fixed moment
     (midnight Eastern, UTC-5), so it is the same for every visitor whatever their time zone.
     Before it, elements with class "promo" are shown; after it they stay hidden and leave no gap.
     Preview another date by adding ?promo-date=YYYY-MM-DD to any page address. */
  var END = new Date('2027-01-31T00:00:00-05:00');
  var now = new Date();
  try {
    var q = /[?&]promo-date=(\d{4}-\d{2}-\d{2})/.exec(window.location.search);
    if (q) now = new Date(q[1] + 'T12:00:00-05:00');
  } catch (err) {}
  if (now < END) {
    var promos = document.querySelectorAll('.promo');
    for (var i = 0; i < promos.length; i++) promos[i].classList.add('show');
    document.documentElement.classList.add('promo-on');
  }

  /* ---------- Menu ---------- */
  var header = document.querySelector('header.site');
  var btn = document.querySelector('.menu-btn');
  if (header && btn) {
    btn.addEventListener('click', function () {
      var open = header.classList.toggle('menu-open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
  }
  var dds = document.querySelectorAll('.dd');
  for (var j = 0; j < dds.length; j++) {
    (function (dd) {
      var b = dd.querySelector('button');
      b.addEventListener('click', function () {
        var open = !dd.classList.contains('open');
        for (var k = 0; k < dds.length; k++) { dds[k].classList.remove('open'); dds[k].querySelector('button').setAttribute('aria-expanded', 'false'); }
        if (open) { dd.classList.add('open'); b.setAttribute('aria-expanded', 'true'); }
      });
    })(dds[j]);
  }
  document.addEventListener('click', function (e) {
    if (!e.target.closest || e.target.closest('.dd')) return;
    for (var k = 0; k < dds.length; k++) { dds[k].classList.remove('open'); dds[k].querySelector('button').setAttribute('aria-expanded', 'false'); }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    for (var k = 0; k < dds.length; k++) { dds[k].classList.remove('open'); dds[k].querySelector('button').setAttribute('aria-expanded', 'false'); }
    if (header && header.classList.contains('menu-open')) { header.classList.remove('menu-open'); if (btn) btn.setAttribute('aria-expanded', 'false'); }
  });

  /* ---------- Footer year ---------- */
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

  /* ---------- Form submissions (counted on the thank-you page) ---------- */
  var forms = document.querySelectorAll('form.f');
  for (var f = 0; f < forms.length; f++) {
    forms[f].addEventListener('submit', function (e) {
      knTrack('form_submit_attempt', { form_name: e.target.getAttribute('data-form') || 'form' });
    });
  }
})();
