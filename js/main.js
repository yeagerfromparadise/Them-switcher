/* =========================================
   HUNTER × HUNTER — SITE ȘCOLAR
   script.js — JavaScript: Theme Switcher
   =========================================

   TEMA JAVASCRIPT: THEME SWITCHER
   ─────────────────────────────────
   Această secțiune implementează un sistem
   complet de comutare a temelor (Întunecat / Luminos)
   cu salvare în localStorage, tranziții animate,
   particule dinamice în hero și efecte suplimentare.
*/

"use strict";

/* ──────────────────────────────────────────
   1. THEME SWITCHER
   Componentă principală JavaScript
   ────────────────────────────────────────── */

const ThemeSwitcher = (function () {

  // Referințe la elementele DOM
  const toggle      = document.getElementById('themeToggle');
  const themeLabel  = document.getElementById('theme-label');
  const htmlEl      = document.documentElement;

  // Cheile pentru localStorage
  const STORAGE_KEY = 'hxh-theme';

  // Configurația celor două teme
  const THEMES = {
    dark:  { label: '🌙 Întunecat', checked: false },
    light: { label: '☀️ Luminos',   checked: true  }
  };

  /**
   * Aplică tema specificată pe pagină.
   * Actualizează atributul HTML, label-ul și
   * starea checkbox-ului toggle.
   *
   * @param {string} theme - 'dark' sau 'light'
   */
  function applyTheme(theme) {
    // Setăm atributul pe <html> — CSS-ul citește data-theme
    htmlEl.setAttribute('data-theme', theme);

    // Actualizăm starea toggle-ului și label-ul vizibil
    const cfg = THEMES[theme];
    toggle.checked      = cfg.checked;
    themeLabel.textContent = cfg.label;

    // Salvăm preferința în localStorage
    localStorage.setItem(STORAGE_KEY, theme);

    // Adăugăm un efect vizual de tranziție pe body
    document.body.classList.add('theme-transitioning');
    setTimeout(() => {
      document.body.classList.remove('theme-transitioning');
    }, 500);
  }

  /**
   * Citește tema salvată sau detectează
   * preferința sistemului de operare.
   *
   * @returns {string} tema inițială
   */
  function getInitialTheme() {
    // 1. Verificăm dacă utilizatorul a ales anterior
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'dark' || saved === 'light') return saved;

    // 2. Detectăm preferința sistemului (prefers-color-scheme)
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    return prefersDark ? 'dark' : 'light';
  }

  /**
   * Inițializează Theme Switcher-ul:
   * - Citește tema inițială
   * - Aplică tema pe pagină
   * - Atașează event listener pe toggle
   */
  function init() {
    const initialTheme = getInitialTheme();
    applyTheme(initialTheme);

    // Eveniment: utilizatorul apasă switch-ul
    toggle.addEventListener('change', function () {
      const newTheme = this.checked ? 'light' : 'dark';
      applyTheme(newTheme);
    });

    // Opțional: ascultăm schimbarea preferinței OS în timp real
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
      // Schimbăm tema doar dacă utilizatorul nu a ales manual
      if (!localStorage.getItem(STORAGE_KEY)) {
        applyTheme(e.matches ? 'dark' : 'light');
      }
    });
  }

  // Returnăm API-ul public
  return { init, applyTheme };

})();


/* ──────────────────────────────────────────
   2. PARTICLE SYSTEM — Fundal Hero
   Creează particule animate în secțiunea hero
   ────────────────────────────────────────── */

function initParticles() {
  const container = document.getElementById('particles');
  if (!container) return;

  const COUNT = 25;

  for (let i = 0; i < COUNT; i++) {
    const p = document.createElement('div');
    p.className = 'particle';

    const size     = Math.random() * 5 + 2;          // 2px – 7px
    const left     = Math.random() * 100;             // % pe lățime
    const duration = Math.random() * 12 + 8;          // 8s – 20s
    const delay    = Math.random() * 10;              // 0s – 10s întârziere

    p.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      left: ${left}%;
      animation-duration: ${duration}s;
      animation-delay: -${delay}s;
    `;

    container.appendChild(p);
  }
}


/* ──────────────────────────────────────────
   3. SCROLL ANIMATIONS — Apariție la scroll
   Elementele apar lin când intră în viewport
   ────────────────────────────────────────── */

function initScrollAnimations() {
  // Adăugăm clasa inițială tuturor elementelor animate
  const targets = document.querySelectorAll(
    '.char-card, .stat-card, .nen-card, .tl-content, .despre-text p'
  );

  targets.forEach((el) => {
    el.style.opacity    = '0';
    el.style.transform  = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  });

  // Creăm un IntersectionObserver care le face vizibile
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          // Animație în trepte pentru grupuri de elemente
          setTimeout(() => {
            entry.target.style.opacity   = '1';
            entry.target.style.transform = 'translateY(0)';
          }, i * 80);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  targets.forEach((el) => observer.observe(el));
}


/* ──────────────────────────────────────────
   4. NAVBAR SCROLL BEHAVIOR
   Navbar devine mai compact la scroll
   ────────────────────────────────────────── */

function initNavbarScroll() {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      navbar.style.padding = '0.6rem 2.5rem';
      navbar.style.borderBottomColor = 'rgba(255,255,255,0.12)';
    } else {
      navbar.style.padding = '1rem 2.5rem';
      navbar.style.borderBottomColor = '';
    }
  }, { passive: true });
}


/* ──────────────────────────────────────────
   5. SMOOTH SCROLL pentru link-uri nav
   ────────────────────────────────────────── */

function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const target = document.querySelector(link.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
}


/* ──────────────────────────────────────────
   6. CARD GLOW EFFECT
   Efectul de strălucire pe card-uri urmărește culoarea personajului
   ────────────────────────────────────────── */

function initCardGlow() {
  document.querySelectorAll('.char-card').forEach((card) => {
    const color = card.getAttribute('data-color');
    if (!color) return;

    const glow = card.querySelector('.card-glow');
    if (glow) {
      // Convertim culoarea hex în rgba pentru gradient
      glow.style.background =
        `radial-gradient(ellipse at 50% 0%, ${color}30 0%, transparent 70%)`;
    }

    // La hover: adăugăm o bordură colorată subtilă
    card.addEventListener('mouseenter', () => {
      card.style.borderColor = color + '60';
    });
    card.addEventListener('mouseleave', () => {
      card.style.borderColor = '';
    });
  });
}


/* ──────────────────────────────────────────
   7. INIȚIALIZARE GLOBALĂ
   Pornim toate modulele după ce DOM-ul
   este complet încărcat
   ────────────────────────────────────────── */

document.addEventListener('DOMContentLoaded', function () {

  // 🎨 TEMA principală — funcționalitatea JS cerută
  ThemeSwitcher.init();

  // ✨ Particule hero
  initParticles();

  // 👁 Animații la scroll
  initScrollAnimations();

  // 📜 Navbar comportament
  initNavbarScroll();

  // 🔗 Scroll fluid
  initSmoothScroll();

  // 💡 Efecte card
  initCardGlow();

  console.log(
    '%c🎴 Hunter × Hunter — Site Școlar\n' +
    '%cTheme Switcher activ! Folosiți switch-ul din navbar.',
    'color: #f0c040; font-size: 14px; font-weight: bold;',
    'color: #9aa0b8; font-size: 12px;'
  );
});