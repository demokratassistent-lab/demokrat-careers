// Настройки сайта. Меняются без программиста: открыть файл, поправить значение в кавычках.
window.SITE_CONFIG = {
  // Ссылка на опубликованную Google-таблицу вакансий в формате CSV
  // (Файл → Поделиться → Опубликовать в интернете → лист «Вакансии» → CSV).
  // Пока пусто, сайт показывает вакансии из файла data/vacancies.js.
  vacanciesCsvUrl: "",

  // Адрес веб-приложения Google Apps Script, которое принимает анкеты
  // (записывает в таблицу и шлёт письмо/сообщение в Telegram). См. apps-script.gs.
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
