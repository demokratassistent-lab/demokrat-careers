// Настройки сайта. Меняются без программиста: открыть файл, поправить значение в кавычках.
window.SITE_CONFIG = {
  // Обычно пусто: вакансии берутся из трекера через скрипт (formEndpoint + "?vacancies=1").
  // Можно указать отдельную CSV-ссылку. Если ничего не работает, сайт показывает data/vacancies.js.
  vacanciesCsvUrl: "",

  // Адрес веб-приложения Google Apps Script (apps-script-sait.gs): принимает анкеты
  // и отдаёт активные вакансии из трекера.
  formEndpoint: "",

  // Номер счётчика Яндекс.Метрики (только цифры). Пусто = счётчик не подключён.
  yandexMetrikaId: "",

  contacts: {
    phone: "+7 (930) 691-03-59",
    phoneHref: "tel:+79306910359",
    email: "info@demokratfr.ru",
    telegram: "",   // например https://t.me/demokrat_hr
    whatsapp: "",   // например https://wa.me/79300000000
    vk: ""
  },

  mainSite: "https://demokrat-consulting.ru",
  responseDays: 3
};
