/**
 * Pentech Hub — Tech Connect 2025 · Main Script
 * Author : Nkrumah Samuel Kojo
 * Course : PBSE304 · Pentecost University
 * Date   : November 2025
 */

'use strict';

/* ── Helpers ────────────────────────────────────────────────── */
const qs  = (s, root = document) => root.querySelector(s);
const qsa = (s, root = document) => Array.from(root.querySelectorAll(s));

/** Sets the current year in every element with class .year */
function setYear() {
  const year = new Date().getFullYear();
  qsa('.year').forEach(el => (el.textContent = year));
}

/* ── Nav Toggle (mobile) ────────────────────────────────────── */
function initNavToggle() {
  const btn = qs('#navToggle');
  const nav = qs('#mainNav');
  if (!btn || !nav) return;

  btn.addEventListener('click', () => {
    nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', nav.classList.contains('open'));
  });

  // Close nav when a link is clicked
  qsa('a', nav).forEach(a =>
    a.addEventListener('click', () => nav.classList.remove('open'))
  );
}

/* ── Hero Slideshow ─────────────────────────────────────────── */
function initSlideshow() {
  const slides = qsa('.slide');
  if (slides.length < 2) return;

  let current = 0;

  function goTo(index) {
    slides[current].style.opacity = '0';
    current = (index + slides.length) % slides.length;
    slides[current].style.opacity = '1';
  }

  setInterval(() => goTo(current + 1), 6000);
}

/* ── Countdown Timer ────────────────────────────────────────── */
function initCountdown() {
  const cdEl = qs('#countdown');
  if (!cdEl) return;

  // Change this date to the real event date
  const eventDate = new Date('2025-12-05T09:00:00');

  const daysEl  = qs('#days');
  const hrsEl   = qs('#hours');
  const minsEl  = qs('#minutes');
  const secsEl  = qs('#seconds');

  function pad(n) { return String(n).padStart(2, '0'); }

  function tick() {
    const diff = Math.max(0, eventDate - Date.now());
    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff % 86400000) / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);

    if (daysEl)  daysEl.textContent  = pad(d);
    if (hrsEl)   hrsEl.textContent   = pad(h);
    if (minsEl)  minsEl.textContent  = pad(m);
    if (secsEl)  secsEl.textContent  = pad(s);
  }

  tick();
  setInterval(tick, 1000);
}

/* ── Registration Form ──────────────────────────────────────── */
function initRegistration() {
  const form = qs('#regForm');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();

    const name       = form.name.value.trim();
    const email      = form.email.value.trim();
    const org        = form.org.value.trim();
    const interest   = form.interest.value;
    const attendance = form.querySelector('input[name="attendance"]:checked');
    const comments   = form.comments.value.trim();

    const errors = [];
    if (!name)                              errors.push('Full Name is required.');
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
                                            errors.push('A valid email address is required.');
    if (!org)                               errors.push('Institution / Organization is required.');
    if (!interest)                          errors.push('Please select an Interest Area.');
    if (!attendance)                        errors.push('Please select an Attendance Type.');

    if (errors.length) {
      alert('Please fix the following:\n• ' + errors.join('\n• '));
      return;
    }

    const params = new URLSearchParams({ name, email, org, interest,
      attendance: attendance.value, comments });

    window.location.href = 'confirmation.html?' + params.toString();
  });
}

/* ── Confirmation Page ──────────────────────────────────────── */
function initConfirmation() {
  const detailsEl = qs('#details');
  if (!detailsEl) return;

  const p = new URLSearchParams(window.location.search);
  const get = key => p.get(key) || '—';

  detailsEl.innerHTML = `
    <dl class="summary">
      <dt>Full Name</dt>      <dd>${escHtml(get('name'))}</dd>
      <dt>Email</dt>          <dd>${escHtml(get('email'))}</dd>
      <dt>Organization</dt>   <dd>${escHtml(get('org'))}</dd>
      <dt>Interest Area</dt>  <dd>${escHtml(get('interest'))}</dd>
      <dt>Attendance</dt>     <dd>${escHtml(get('attendance'))}</dd>
      <dt>Comments</dt>       <dd>${escHtml(get('comments') || 'None')}</dd>
    </dl>
  `;
}

/** Escapes HTML special chars to prevent injection */
function escHtml(str) {
  return String(str).replace(/[&<>"']/g, m =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m])
  );
}

/* ── Gallery Modal ──────────────────────────────────────────── */
function initGalleryModal() {
  const grid     = qs('#galleryGrid');
  const modal    = qs('#modal');
  const modalImg = qs('#modalImg');
  const closeBtn = qs('#modalClose');

  if (!grid || !modal) return;

  function openModal(src, alt) {
    modalImg.src = src;
    modalImg.alt = alt || 'Event photo';
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    modalImg.src = '';
    document.body.style.overflow = '';
  }

  grid.addEventListener('click', e => {
    const img = e.target.closest('img');
    if (img) openModal(img.src, img.alt);
  });

  closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
}

/* ── Feedback Form ──────────────────────────────────────────── */
function initFeedbackForm() {
  const form = qs('#feedbackForm');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    alert('Thanks — your feedback has been received (simulated).');
    form.reset();
  });
}

/* ── Init ───────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  setYear();
  initNavToggle();
  initSlideshow();
  initCountdown();
  initRegistration();
  initConfirmation();
  initGalleryModal();
  initFeedbackForm();
});
