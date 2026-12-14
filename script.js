(() => {
  const toggle = document.getElementById('langToggle');
  let language = 'fa';
  const applyLanguage = (next) => {
    language = next;
    const isEnglish = language === 'en';
    document.documentElement.lang = language;
    document.documentElement.dir = isEnglish ? 'ltr' : 'rtl';
    document.body.setAttribute('lang', language);
    document.querySelectorAll('[data-fa][data-en]').forEach((element) => {
      // Attribute values are content, never rendered as visible text or HTML attributes.
      element.innerHTML = element.getAttribute(isEnglish ? 'data-en' : 'data-fa');
    });
    toggle.textContent = isEnglish ? 'FA' : 'EN';
    toggle.setAttribute('aria-label', isEnglish ? 'Switch to Persian' : 'Switch to English');
    try { localStorage.setItem('alireza-site-language', language); } catch (_) {}
  };
  toggle.addEventListener('click', () => applyLanguage(language === 'fa' ? 'en' : 'fa'));
  let saved = 'fa';
  try { saved = localStorage.getItem('alireza-site-language') || 'fa'; } catch (_) {}
  applyLanguage(saved === 'en' ? 'en' : 'fa');
})();
