const navbar = document.getElementById('topNavbar');
const toggleBtn = document.getElementById('toggleBtn');
const navLinks = Array.from(document.querySelectorAll('.nav-link'));

toggleBtn.addEventListener('click', () => {
  navbar.classList.toggle('expanded');
});

function setActiveLink(hash) {
  navLinks.forEach(link => {
    const isActive = link.getAttribute('href') === hash;
    link.classList.toggle('active', isActive);

    if (isActive) {
      link.setAttribute('aria-current', 'page');
    } else {
      link.removeAttribute('aria-current');
    }
  });

  localStorage.setItem('activeNavLink', hash);
}

function updateActiveLink() {
  const hash = window.location.hash || localStorage.getItem('activeNavLink') || '#hem';
  setActiveLink(hash || '#hem');
}

navLinks.forEach(link => {
  link.addEventListener('click', () => {
    setActiveLink(link.getAttribute('href'));
  });
});

window.addEventListener('hashchange', updateActiveLink);
updateActiveLink();

const translations = {
  sv: { flag: '🇸🇪', name: 'Svenska', home: 'Hem', profile: 'Profil', settings: 'Inställningar', toggle: 'Visa menytexter', menuLabel: 'Välj språk', title: 'Niklas Mattsson' },
  en: { flag: '🇬🇧', name: 'English', home: 'Home', profile: 'Profile', settings: 'Settings', toggle: 'Show menu text', menuLabel: 'Choose language', title: 'Niklas Mattsson' },
  de: { flag: '🇩🇪', name: 'Deutsch', home: 'Startseite', profile: 'Profil', settings: 'Einstellungen', toggle: 'Menütext anzeigen', menuLabel: 'Sprache wählen', title: 'Niklas Mattsson' },
  nl: { flag: '🇳🇱', name: 'Nederlands', home: 'Home', profile: 'Profiel', settings: 'Instellingen', toggle: 'Menutekst tonen', menuLabel: 'Taal kiezen', title: 'Niklas Mattsson' },
  ru: { flag: '🇷🇺', name: 'Русский', home: 'Главная', profile: 'Профиль', settings: 'Настройки', toggle: 'Показать текст меню', menuLabel: 'Выберите язык', title: 'Niklas Mattsson' },
  es: { flag: '🇪🇸', name: 'Español', home: 'Inicio', profile: 'Perfil', settings: 'Configuración', toggle: 'Mostrar texto del menú', menuLabel: 'Elegir idioma', title: 'Niklas Mattsson' },
  uk: { flag: '🇺🇦', name: 'Українська', home: 'Головна', profile: 'Профіль', settings: 'Налаштування', toggle: 'Показати текст меню', menuLabel: 'Вибрати мову', title: 'Niklas Mattsson' }
};

const languageBtn = document.getElementById('languageBtn');
const languageMenu = document.getElementById('languageMenu');
const languageOptions = Array.from(languageMenu.querySelectorAll('[data-lang]'));
const currentFlag = document.getElementById('currentFlag');
const currentLanguage = document.getElementById('currentLanguage');

function setLanguage(lang) {
  const text = translations[lang] || translations.sv;

  document.documentElement.lang = lang;
  document.title = text.title;
  currentFlag.textContent = text.flag;
  currentLanguage.textContent = text.name;
  languageMenu.setAttribute('aria-label', text.menuLabel);

  document.querySelectorAll('[data-i18n]').forEach(element => {
    element.textContent = text[element.dataset.i18n];
  });

  navLinks.forEach(link => {
    const labelKeys = {
      '#hem': 'home',
      '#profil': 'profile',
      '#inställningar': 'settings'
    };
    const translatedLabel = text[labelKeys[link.getAttribute('href')]];
    if (translatedLabel) {
      link.setAttribute('aria-label', translatedLabel);
    }
  });

  toggleBtn.setAttribute('aria-label', text.toggle);
  languageOptions.forEach(option => {
    option.setAttribute('aria-selected', String(option.dataset.lang === lang));
  });

  localStorage.setItem('selectedLanguage', lang);
}

function closeLanguageMenu() {
  languageMenu.classList.remove('open');
  languageBtn.setAttribute('aria-expanded', 'false');
}

languageBtn.addEventListener('click', () => {
  const isOpen = languageMenu.classList.toggle('open');
  languageBtn.setAttribute('aria-expanded', String(isOpen));
  if (isOpen) {
    languageMenu.querySelector('[aria-selected="true"]')?.focus();
  }
});

languageOptions.forEach(option => {
  option.addEventListener('click', () => {
    setLanguage(option.dataset.lang);
    closeLanguageMenu();
    languageBtn.focus();
  });

  option.addEventListener('keydown', event => {
    const index = languageOptions.indexOf(option);
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      const direction = event.key === 'ArrowDown' ? 1 : -1;
      languageOptions[(index + direction + languageOptions.length) % languageOptions.length].focus();
    }
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      setLanguage(option.dataset.lang);
      closeLanguageMenu();
      languageBtn.focus();
    }
  });
});

document.addEventListener('click', event => {
  if (!event.target.closest('.language-switcher')) {
    closeLanguageMenu();
  }
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    closeLanguageMenu();
    languageBtn.focus();
  }
});

setLanguage(localStorage.getItem('selectedLanguage') || 'sv');
