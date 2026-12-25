/**
 * Main Website Script
 * Handles:
 * 1. Bilingual language switching (Khmer default, persisted in localStorage)
 * 2. Mobile navigation drawer toggle
 * 3. Active navigation highlight
 * 4. Contact form interactive feedback
 */

const STORAGE_KEY = "cambodia_travel_lang";
const DEFAULT_LANG = "km";

/**
 * Apply the selected language across the entire page
 * @param {string} lang - "km" or "en"
 */
function setLanguage(lang) {
  const activeLang = TRANSLATIONS[lang] ? lang : DEFAULT_LANG;
  const dict = TRANSLATIONS[activeLang];

  // Update <html lang="..."> attribute for proper typography & accessibility
  document.documentElement.setAttribute("lang", activeLang);

  // Translate all elements with data-i18n attribute
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key] !== undefined) {
      el.textContent = dict[key];
    }
  });

  // Translate input/textarea placeholders with data-i18n-placeholder
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (dict[key] !== undefined) {
      el.setAttribute("placeholder", dict[key]);
    }
  });

  // Update active state on language switcher buttons
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    const btnLang = btn.getAttribute("data-lang");
    btn.classList.toggle("active", btnLang === activeLang);
    btn.setAttribute("aria-pressed", btnLang === activeLang ? "true" : "false");
  });

  // Save preference in localStorage
  try {
    localStorage.setItem(STORAGE_KEY, activeLang);
  } catch (err) {
    // Ignore storage errors in restricted environments
  }
}

/**
 * Read saved language from localStorage or return default ("km")
 */
function getSavedLanguage() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved && TRANSLATIONS[saved] ? saved : DEFAULT_LANG;
  } catch (err) {
    return DEFAULT_LANG;
  }
}

document.addEventListener("DOMContentLoaded", () => {
  // 1. Initialize saved or default language
  const initialLang = getSavedLanguage();
  setLanguage(initialLang);

  // 2. Attach click listeners to language switcher buttons
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const selectedLang = btn.getAttribute("data-lang");
      setLanguage(selectedLang);
    });
  });

  // 3. Mobile menu toggle
  const mobileToggle = document.querySelector(".mobile-toggle");
  const navLinks = document.querySelector(".nav-links");
  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener("click", () => {
      navLinks.classList.toggle("open");
    });

    // Close menu when clicking a link on mobile
    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
      });
    });
  }

  // 4. Contact form submission handler (client-side only)
  const contactForm = document.getElementById("inquiry-form");
  const formStatus = document.getElementById("form-status");
  if (contactForm && formStatus) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      formStatus.classList.add("success");
      formStatus.style.display = "block";
      contactForm.reset();
    });
  }
});
