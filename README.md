# 🖥️ Pentech Hub — Tech Connect 2025

A multi-page event website for **Tech Connect 2025**, Pentech Hub's annual technology conference at Pentecost University, Ghana. Built with pure HTML, CSS, and JavaScript — no frameworks, no dependencies.

---

## 🌐 Live Demo

> Open `index.html` in your browser — no server required.

---

## ✨ Features

- **7-page website** — Home, About, Speakers, Schedule, Gallery, Register, Contact, Confirmation
- **Hero slideshow** — auto-rotating banner with smooth fade transitions
- **Live countdown timer** — counts down to the event date
- **Speaker cards** — hover to reveal speaker bios
- **Registration form** — client-side validation, redirects to confirmation page
- **Image gallery** — lightbox modal with keyboard (Esc) and click-outside support
- **Contact / Feedback form** — simulated submission
- **Mobile-responsive** — hamburger menu on small screens
- **Accessible markup** — ARIA labels, semantic HTML5, keyboard support
- **Zero dependencies** — runs fully offline

---

## 📁 Project Structure

```
Pentech-Hub/
│
├── index.html            # Home page (hero, countdown, highlights)
├── about.html            # About the event & Pentech Hub
├── speakers.html         # Speaker cards with hover bios
├── schedule.html         # Day 1 event schedule table
├── gallery.html          # Photo gallery with lightbox
├── register.html         # Registration form
├── confirmation.html     # Post-registration confirmation
├── contact.html          # Contact info + feedback form
│
├── assets/
│   ├── css/
│   │   └── style.css     # All styles — design tokens, layout, components
│   └── js/
│       └── scripts.js    # All interactivity — slideshow, countdown, forms, gallery
│
└── README.md
```

---

## 🚀 Getting Started

1. **Clone the repository:**
   ```bash
   git clone https://github.com/YOUR_USERNAME/Pentech-Hub.git
   ```

2. **Open in your browser:**
   ```bash
   cd Pentech-Hub
   open index.html
   ```

No build step. No npm install. Just open and run.

---

## 🛠️ Built With

- **HTML5** — semantic elements (`<header>`, `<main>`, `<section>`, `<article>`, `<footer>`)
- **CSS3** — custom properties (design tokens), CSS Grid, Flexbox, transitions
- **Vanilla JavaScript (ES6+)** — `'use strict'`, modular function organization

---

## 📅 Customization

To update the countdown event date, open `assets/js/scripts.js` and change:

```js
const eventDate = new Date('2025-12-05T09:00:00');
```

Replace with your actual event date and time.

---

## 🔮 Future Improvements

- [ ] Add a Day 2 / Day 3 schedule tab switcher
- [ ] Backend integration for real form submission and email confirmation
- [ ] CMS integration for dynamic speaker and schedule content
- [ ] PWA support with offline caching via Service Worker

---

## 👤 Author

**Nkrumah Samuel Kojo**
- Student ID: PUIS/23210007
- Course: PBSE304 · Pentecost University, Ghana
- GitHub: [@SamuelNkrumah](https://github.com/SamuelNkrumah)

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

> _Built as a coursework project at Pentecost University — November 2025._
