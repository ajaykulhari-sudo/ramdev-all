// ─────────────────────────────────────────────────────────────
// Booking engine
//
// Live rates, availability and checkout live on the DigiStay booking engine.
// This site never quotes an availability or a total — it hands the guest's
// dates over and lets the engine stay the source of truth.
//
// Verified contract (2026-07-27):
//   https://digibooking.in/H585  → short link for this property
//   https://digibooking.in/hotel/<propertyId>?checkIn=DD-MM-YYYY&checkOut=DD-MM-YYYY&rooms=<adults>-<children>
// ─────────────────────────────────────────────────────────────
const BOOKING = {
  propertyId: '356b0eb0-b8fd-4016-a63e-0e0fb6099c3b',
  base: 'https://digibooking.in/hotel/',
  shortLink: 'https://digibooking.in/H585',
};

// The engine expects DD-MM-YYYY; <input type="date"> gives YYYY-MM-DD.
function toEngineDate(isoDate) {
  const [y, m, d] = isoDate.split('-');
  return `${d}-${m}-${y}`;
}

function bookingUrl({ checkIn, checkOut, adults, children }) {
  const url = new URL(BOOKING.base + BOOKING.propertyId);
  if (checkIn) url.searchParams.set('checkIn', toEngineDate(checkIn));
  if (checkOut) url.searchParams.set('checkOut', toEngineDate(checkOut));
  url.searchParams.set('rooms', `${adults || 2}-${children || 0}`);
  return url.toString();
}

function isoShift(days) {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}

// Every "Reserve" / "Check Availability" button on every page goes to the
// booking page.
(function () {
  document.querySelectorAll('[data-book]').forEach((el) => {
    el.setAttribute('href', BOOKING.shortLink);
    el.setAttribute('target', '_blank');
    el.setAttribute('rel', 'noopener');
  });
})();

// Default check-in/out dates for any date inputs
(function () {
  const inputs = document.querySelectorAll('input[type="date"]');
  if (!inputs.length) return;
  inputs.forEach((inp) => {
    const isIn = inp.name === 'checkin' || inp.id.includes('checkin');
    const isOut = inp.name === 'checkout' || inp.id.includes('checkout');
    if (isIn) { inp.min = isoShift(0); inp.value = isoShift(0); }
    if (isOut) { inp.min = isoShift(1); inp.value = isoShift(1); }
  });
})();

// The homepage booking strip carries the guest's dates through to the engine.
(function () {
  const strip = document.getElementById('booking-strip');
  if (!strip) return;

  const checkin = strip.querySelector('#bs-checkin');
  const checkout = strip.querySelector('#bs-checkout');
  const go = strip.querySelector('[data-book-strip]');
  if (!checkin || !checkout || !go) return;

  // Departure always trails arrival by at least one night.
  checkin.addEventListener('change', () => {
    const next = new Date(checkin.value);
    next.setDate(next.getDate() + 1);
    const nextIso = next.toISOString().slice(0, 10);
    checkout.min = nextIso;
    if (checkout.value <= checkin.value) checkout.value = nextIso;
  });

  go.addEventListener('click', (e) => {
    e.preventDefault();
    window.open(
      bookingUrl({
        checkIn: checkin.value,
        checkOut: checkout.value,
        adults: strip.querySelector('#bs-adults')?.value,
        children: strip.querySelector('#bs-children')?.value,
      }),
      '_blank',
      'noopener'
    );
  });
})();

// ─────────────────────────────────────────────────────────────
// Enquiry form (contact page)
//
// The site is static — there is no server to POST to. Rather than swallow an
// enquiry silently, the form composes the email in the guest's own mail app so
// they can see it leave. Bookings don't come through here; they go to the
// engine, which can actually hold a room.
// ─────────────────────────────────────────────────────────────
const ENQUIRY_TO = 'hotelramdev4000@gmail.com';

(function () {
  const form = document.getElementById('enquiry-form');
  if (!form) return;

  const val = (id) => (form.querySelector('#' + id)?.value || '').trim();

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = `${val('fname')} ${val('lname')}`.trim();
    const stay = val('checkin') && val('checkout')
      ? `${val('checkin')} to ${val('checkout')}`
      : 'Dates not fixed yet';

    const body = [
      `Name: ${name}`,
      `Email: ${val('email')}`,
      `Phone: ${val('phone') || '—'}`,
      '',
      `Stay: ${stay}`,
      `Guests: ${val('guests')}`,
      `Room preference: ${val('room')}`,
      '',
      'Message:',
      val('message') || '—',
    ].join('\n');

    window.location.href =
      `mailto:${ENQUIRY_TO}` +
      `?subject=${encodeURIComponent('Website enquiry — ' + (name || 'Hotel Ramdev'))}` +
      `&body=${encodeURIComponent(body)}`;
  });
})();

// Mobile menu — below 980px the nav links collapse behind the ☰ button.
(function () {
  const nav = document.querySelector('.nav');
  const toggle = nav && nav.querySelector('.menu-toggle');
  const links = nav && nav.querySelector('.nav-links');
  if (!toggle || !links) return;

  const setOpen = (open) => {
    links.classList.toggle('open', open);
    nav.classList.toggle('menu-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.textContent = open ? '✕' : '☰';
  };

  toggle.setAttribute('aria-expanded', 'false');
  toggle.addEventListener('click', () => setOpen(!links.classList.contains('open')));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') setOpen(false);
  });
  window.addEventListener('resize', () => {
    if (window.innerWidth > 980) setOpen(false);
  });
})();

// Copyright year, so the footer never goes stale.
(function () {
  const y = String(new Date().getFullYear());
  document.querySelectorAll('[data-year]').forEach((el) => (el.textContent = y));
})();
