/*
 * Craftera Website JavaScript
 *
 * Handles theme toggling (light/dark), mobile navigation toggle and
 * dynamic updates to logos and hero backgrounds. Theme preference
 * persists via localStorage.
 */

(() => {
  /**
   * Update theme based on provided value ('light' or 'dark').
   * This function swaps CSS variables by toggling the data-theme attribute,
   * updates the theme toggle button icon/text, switches logo images and
   * background images. It gracefully handles pages that lack a hero
   * section by checking for its presence.
   *
   * @param {string} theme - 'light' or 'dark'
   */
  function setTheme(theme) {
    const html = document.documentElement;
    html.setAttribute('data-theme', theme);
    localStorage.setItem('craftera-theme', theme);
    // update toggle button text/icon
    const toggleBtn = document.querySelector('.theme-toggle');
    if (toggleBtn) {
      toggleBtn.textContent = theme === 'dark' ? '☀️' : '🌙';
    }
    // swap logo
    const logoImg = document.querySelector('.logo img');
    if (logoImg) {
      logoImg.src = theme === 'dark'
        ? 'assets/images/logo-light.png'
        : 'assets/images/logo-dark.png';
    }
    // swap hero background image if hero exists
    const heroSection = document.querySelector('.hero');
    if (heroSection) {
      heroSection.style.backgroundImage = `url('assets/images/hero-${theme}.png')`;
    }
  }

  /**
   * Initialise theme on page load. Reads the saved theme from
   * localStorage or falls back to the system preference via
   * matchMedia. Defaults to light if neither is defined.
   */
  function initTheme() {
    const saved = localStorage.getItem('craftera-theme');
    if (saved) {
      setTheme(saved);
    } else {
      const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
      setTheme(prefersDark ? 'dark' : 'light');
    }
  }

  /**
   * Setup listeners for theme toggle and mobile menu toggle. This
   * function executes once DOM is fully loaded.
   */
  function initEventHandlers() {
    const toggleBtn = document.querySelector('.theme-toggle');
    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-theme') || 'light';
        const newTheme = current === 'dark' ? 'light' : 'dark';
        setTheme(newTheme);
      });
    }
    // mobile nav toggling
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    if (menuToggle && navLinks) {
      menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('open');
        menuToggle.classList.toggle('open');
      });
      // close menu when clicking a nav link
      navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
          navLinks.classList.remove('open');
          menuToggle.classList.remove('open');
        });
      });
    }
  }

  // Wait for DOMContentLoaded before initialising
  document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initEventHandlers();
  });
})();