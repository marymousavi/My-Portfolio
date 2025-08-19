i18next
  .use(i18nextHttpBackend)
  .use(i18nextBrowserLanguageDetector)
  .init({
    fallbackLng: 'fa',
    debug: true,
    backend: {
      loadPath: './locales/{{lng}}.json'
    }
  }, function(err, t) {
    jqueryI18next.init(i18next, $);
    updateContent();
  });

// ✅ تابع تغییر زبان
function setLanguage(lang) {
  i18next.changeLanguage(lang, () => {
    localStorage.setItem('language', lang);
    updateContent();
  });
}

// ✅ فقط یک بار تعریف تابع updateContent
function updateContent() {
  $('[data-i18n]').localize();

  // تغییر جهت نوشتار
  document.documentElement.dir = i18next.language === 'fa' ? 'rtl' : 'ltr';
  document.documentElement.lang = i18next.language;
}

// ✅ مقداردهی اولیه زبان ذخیره‌شده
window.onload = function() {
  const lang = localStorage.getItem('language') || 'fa';
  i18next.changeLanguage(lang, updateContent);
};