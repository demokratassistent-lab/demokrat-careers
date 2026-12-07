(function () {
  "use strict";
  var CFG = window.SITE_CONFIG || {};
  var $ = function (s, r) { return (r || document).querySelector(s); };

  // ---------- Шаблоны должностей: обязанности, требования, модель оплаты ----------
  var ROLES = [
    { key: "главный врач", cat: "Управление клиникой", pay: "Оклад по грейду + бонусы + KPI",
      duties: ["Организация лечебного процесса и контроль качества лечения", "Руководство врачами и ассистентами", "Внедрение протоколов лечения сети", "Работа со сложными клиническими случаями", "Контроль документации и соответствия лицензионным требованиям"],
      req: ["Высшее медицинское образование, действующий сертификат/аккредитация", "Опыт работы стоматологом от 5 лет", "Опыт руководства командой будет преимуществом"] },
    { key: "управляющ", cat: "Управление клиникой", pay: "Оклад по грейду + бонусы + KPI",
      duties: ["Выполнение плана выручки клиники", "Управление командой администраторов и кураторов", "Контроль загрузки врачей и расписания", "Работа с отзывами и качеством сервиса", "Отчётность перед собственником и УК «Демократ»"],
      req: ["Опыт управления клиникой или отделом продаж в медицине", "Умение работать с цифрами и планами", "Готовность к обучению по стандартам сети"] },
    { key: "куратор", cat: "Лечебный кураторат", pay: "Оклад + % от продаж + премия за план + KPI",
      duties: ["Консультации пациентов после диагностики", "Презентация и согласование плана лечения", "Ведение пациента от первичного приёма до завершения лечения", "Работа с CRM и воронкой пациентов", "Выполнение плана по конверсии и выручке"],
      req: ["Опыт продаж или работы в медицине", "Грамотная речь, умение выстраивать доверие", "Опыт в стоматологии будет преимуществом"] },
    { key: "старший администратор", cat: "Администрирование", pay: "Оклад + KPI + бонусы за конверсию и отзывы",
      duties: ["Организация работы ресепшн и смен администраторов", "Контроль записи и загрузки врачей", "Обучение новых администраторов", "Работа с жалобами и отзывами пациентов", "Отчётность управляющему"],
      req: ["Опыт работы администратором от 1 года", "Уверенная работа с CRM", "Организаторские навыки"] },
    { key: "администратор", cat: "Администрирование", pay: "Оклад + KPI + бонусы за конверсию и отзывы",
      duties: ["Приём звонков и запись пациентов", "Встреча пациентов в клинике", "Ведение расписания врачей в CRM", "Приём оплаты и работа с документами", "Напоминания пациентам о визитах"],
      req: ["Доброжелательность и грамотная речь", "Уверенный пользователь ПК", "Опыт не обязателен: обучим"] },
    { key: "старшая медсестра", cat: "Сестринский персонал", pay: "Оклад + KPI",
      duties: ["Организация работы медсестёр и ассистентов", "Контроль стерилизации и санэпидрежима", "Учёт и заказ расходных материалов", "Обучение новых сотрудников"],
      req: ["Среднее медицинское образование, действующий сертификат/аккредитация", "Опыт работы медсестрой от 2 лет"] },
    { key: "медсестра", cat: "Сестринский персонал", pay: "Оклад + KPI",
      duties: ["Ассистирование врачу на приёме", "Подготовка кабинета и инструментов", "Стерилизация и соблюдение санэпидрежима", "Учёт расходных материалов"],
      req: ["Среднее медицинское образование", "Опыт не обязателен: обучим работе в стоматологии"] },
    { key: "ассистент", cat: "Сестринский персонал", pay: "Оклад + KPI",
      duties: ["Ассистирование врачу на приёме в четыре руки", "Подготовка кабинета, инструментов и материалов", "Стерилизация и соблюдение санэпидрежима", "Помощь пациенту до и после приёма"],
      req: ["Среднее медицинское образование будет преимуществом", "Опыт не обязателен: обучим работе в стоматологии"] },
    { key: "хирург", cat: "Врачи", pay: "% от выручки, без оклада",
      duties: ["Хирургический приём: удаления любой сложности", "Имплантация и костная пластика (при наличии квалификации)", "Составление планов лечения совместно с ортопедом", "Ведение медицинской документации"],
      req: ["Высшее медицинское образование, сертификат/аккредитация «Стоматология хирургическая»", "Опыт работы от 1 года", "Опыт имплантации будет преимуществом"] },
    { key: "ортопед", cat: "Врачи", pay: "% от выручки, без оклада",
      duties: ["Протезирование на зубах и имплантах", "Составление комплексных планов лечения", "Работа с зуботехнической лабораторией", "Ведение медицинской документации"],
      req: ["Высшее медицинское образование, сертификат/аккредитация «Стоматология ортопедическая»", "Опыт работы от 1 года"] },
    { key: "ортодонт", cat: "Врачи", pay: "% от выручки, без оклада",
      duties: ["Диагностика и планирование ортодонтического лечения", "Лечение на брекет-системах и элайнерах", "Ведение пациентов на всех этапах лечения", "Ведение медицинской документации"],
      req: ["Высшее медицинское образование, сертификат/аккредитация «Ортодонтия»", "Опыт работы от 1 года"] },
    { key: "универсал", cat: "Врачи", pay: "% от выручки, без оклада",
      duties: ["Терапевтический приём: кариес, эндодонтия, реставрации", "Несложные удаления и ортопедические работы", "Составление планов лечения", "Ведение медицинской документации"],
      req: ["Высшее медицинское образование, действующий сертификат/аккредитация", "Опыт работы от 1 года по нескольким направлениям"] },
    { key: "стоматолог", cat: "Врачи", pay: "% от выручки, без оклада", match: /^стоматолог$/i,
      duties: ["Приём пациентов по своему профилю", "Составление планов лечения", "Ведение медицинской документации"],
      req: ["Высшее медицинское образование, действующий сертификат/аккредитация", "Опыт работы от 1 года"] },
    { key: "терапевт", cat: "Врачи", pay: "% от выручки, без оклада",
      duties: ["Лечение кариеса и его осложнений", "Эндодонтическое лечение", "Художественные реставрации", "Профилактика и составление планов лечения", "Ведение медицинской документации"],
      req: ["Высшее медицинское образование, сертификат/аккредитация «Стоматология терапевтическая»", "Опыт работы от 1 года (рассмотрим выпускников ординатуры)"] }
  ];
  var CATS = ["Управление клиникой", "Лечебный кураторат", "Администрирование", "Сестринский персонал", "Врачи"];
  var FORM_POSITIONS = ["Управляющий", "Куратор лечения", "Администратор", "Старший администратор", "Медсестра", "Старшая медсестра", "Ассистент стоматолога", "Терапевт", "Ортопед", "Хирург", "Ортодонт", "Стоматолог-универсал", "Нет опыта, хочу учиться!"];

  function roleFor(pos) {
    var p = (pos || "").toLowerCase();
    for (var i = 0; i < ROLES.length; i++) if (ROLES[i].match ? ROLES[i].match.test(p) : p.indexOf(ROLES[i].key) !== -1) return ROLES[i];
    return { cat: "Врачи", pay: "", duties: [], req: [] };
  }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function slug(s) { return s.toLowerCase().replace(/[^a-zа-яё0-9]+/gi, "-").replace(/^-|-$/g, ""); }
  function plural(n, a, b, c) { var m = n % 10, h = n % 100; return (m === 1 && h !== 11) ? a : (m >= 2 && m <= 4 && (h < 12 || h > 14)) ? b : c; }

  // ---------- Данные ----------
  function parseCSV(text) {
    var rows = [], row = [], cur = "", q = false;
    for (var i = 0; i < text.length; i++) {
      var ch = text[i];
      if (q) { if (ch === '"') { if (text[i + 1] === '"') { cur += '"'; i++; } else q = false; } else cur += ch; }
      else if (ch === '"') q = true;
      else if (ch === ",") { row.push(cur); cur = ""; }
      else if (ch === "\n" || ch === "\r") { if (ch === "\r" && text[i + 1] === "\n") i++; row.push(cur); rows.push(row); row = []; cur = ""; }
      else cur += ch;
    }
    if (cur !== "" || row.length) { row.push(cur); rows.push(row); }
    return rows;
  }
  var KZ = ["атырау", "уральск", "астана", "алматы", "тараз", "актобе", "актау", "шымкент", "караганда", "костанай", "павлодар"];
  var FORMAT_WORDS = /^(франшиза|партн[её]рство|консалтинг|наставничество|wl|white ?lab[le]+)$/i;
  var POS_NAMES = { "админ": "Администратор", "гл врач": "Главный врач", "гл.врач": "Главный врач", "врач": "Стоматолог", "куратор": "Куратор лечения", "терапевт/детство": "Детский стоматолог-терапевт", "детство": "Детский стоматолог-терапевт" };
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function normPos(p) {
    p = p.replace(/\s+/g, " ").trim(); var k = p.toLowerCase().replace(/^врач\s+/, "");
    if (POS_NAMES[p.toLowerCase()]) return POS_NAMES[p.toLowerCase()];
    if (k === "ассистент") return "Ассистент стоматолога";
    if (k === "универсал") return "Стоматолог-универсал";
    return cap(k);
  }
  function splitPositions(raw) {
    raw = raw.trim();
    if (/терапевт\s*\/\s*детство/i.test(raw)) return ["Детский стоматолог-терапевт"];
    if (/хирург\s*\/\s*гл/i.test(raw)) return ["Хирург / главный врач"];
    return raw.split("/").map(function (x) { return x.trim(); }).filter(Boolean).map(normPos);
  }
  function parseAddress(raw, city) {
    var parts = raw.split("|").map(function (x) { return x.trim(); }).filter(function (x) { return x && !FORMAT_WORDS.test(x); });
    var cityRe = new RegExp("^" + city.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "[,\\s]*", "i");
    var addr = "", clinic = "";
    parts.forEach(function (x) {
      var hasCity = cityRe.test(x), y = x.replace(cityRe, "").trim();
      if (!addr && (hasCity || /\d/.test(y) || /^(ул|пр|пер|мкр)/i.test(y))) addr = y; else if (!clinic) clinic = y;
    });
    // «Кирова Санте», «пр-т Богенбай Батыра 1 BP-stom», «ООО «Юдент»» в одной строке без разделителя
    if (addr && !clinic) { var m = addr.match(/^(.*\d[\w\/а-я]*)\s+(.{3,})$/i); if (m && !/^(д|корп|стр|оф|к)\.?\s/i.test(m[2])) { addr = m[1]; clinic = m[2]; } }
    clinic = clinic.replace(/^(ООО|ИП)\s*/i, "").replace(/^["«]|["»]$/g, "").replace(/^Стоматологическая клиника\s*/i, "").trim();
    if (/^стоматологическ/i.test(clinic) === false && /^["«]?[A-ZА-Я]/.test(clinic) === false && clinic.length < 3) clinic = "";
    return { address: addr, clinic: clinic };
  }
  function rowsToVacancies(rows) {
    if (!rows.length) return [];
    var head = rows[0].map(function (h) { return (h || "").toLowerCase().trim(); });
    var col = function (name) { for (var i = 0; i < head.length; i++) if (head[i].indexOf(name) === 0) return i; return -1; };
    var iCity = col("город"), iFmt = col("продукт"), iAddr = col("адрес"), iSt = col("статус"), iPos = col("вакансия");
    var list = [];
    rows.slice(1).forEach(function (r) {
      var g = function (i) { return i < 0 ? "" : String(r[i] || "").replace(/\s+/g, " ").trim(); };
      var city = g(iCity), status = g(iSt).toLowerCase();
      if (!city || status.indexOf("активн") === -1) return;
      var format = g(iFmt), wl = /^(wl|white)/i.test(format);
      var a = parseAddress(g(iAddr), city);
      splitPositions(g(iPos)).forEach(function (pos) {
        var role = roleFor(pos);
        list.push({ city: city, country: KZ.indexOf(city.toLowerCase()) !== -1 ? "Казахстан" : "", format: format,
          clinic: a.clinic, position: pos, income: "", cat: role.cat, role: role,
          displayClinic: wl ? "Стоматологическая клиника сети" : (a.clinic || (/франшиз/i.test(format) ? "Демократ " + city : "Стоматологическая клиника сети")),
          displayAddress: wl ? "" : a.address, id: slug(pos + "-" + city) + "-" + (list.length + 1) });
      });
    });
    return list;
  }
  function loadVacancies() {
    var fallback = function () { return rowsToVacancies(window.FALLBACK_VACANCIES || []); };
    var url = CFG.vacanciesCsvUrl || (CFG.formEndpoint ? CFG.formEndpoint + "?vacancies=1" : "");
    if (!url) return Promise.resolve(fallback());
    return fetch(url, { cache: "no-store" })
      .then(function (r) { if (!r.ok) throw 0; return r.text(); })
      .then(function (t) { var list = rowsToVacancies(parseCSV(t)); return list.length ? list : fallback(); })
      .catch(fallback);
  }

  // ---------- Рендер ----------
  var ALL = [];
  function cityLabel(v) { return v.country ? v.city + " (" + v.country + ")" : v.city; }

  function renderStats() {
    var cities = {}; ALL.forEach(function (v) { cities[v.city] = 1; });
    var n = Object.keys(cities).length;
    $("#statVacancies").textContent = ALL.length;
    $("#statVacancies").nextElementSibling.textContent = plural(ALL.length, "открытая вакансия", "открытые вакансии", "открытых вакансий");
    $("#statCities").textContent = n;
    $("#statCities").nextElementSibling.textContent = plural(n, "город", "города", "городов") + " с наймом сейчас";
  }
  function renderCities() {
    var counts = {}, labels = {};
    ALL.forEach(function (v) { counts[v.city] = (counts[v.city] || 0) + 1; labels[v.city] = cityLabel(v); });
    var names = Object.keys(counts).sort(function (a, b) { return a.localeCompare(b, "ru"); });
    $("#cityChips").innerHTML = names.map(function (c) { return '<button class="chip" data-city="' + esc(c) + '">' + esc(labels[c]) + "<b>" + counts[c] + "</b></button>"; }).join("");
    var fc = $("#fCity"), formCity = $("#formCity");
    names.forEach(function (c) { fc.add(new Option(labels[c], c)); formCity.add(new Option(labels[c], c)); });
    formCity.add(new Option("Другой город", "Другой город"));
    $("#cityChips").addEventListener("click", function (e) {
      var b = e.target.closest(".chip"); if (!b) return;
      fc.value = b.dataset.city; renderList();
      $("#vacancies").scrollIntoView({ behavior: "smooth" });
    });
  }
  function renderFilters() {
    var present = {}; ALL.forEach(function (v) { present[v.cat] = 1; });
    CATS.forEach(function (c) { if (present[c]) $("#fCat").add(new Option(c, c)); });
    $("#fCity").addEventListener("change", renderList);
    $("#fCat").addEventListener("change", renderList);
    FORM_POSITIONS.forEach(function (p) { $("#formPos").add(new Option(p, p)); });
  }
  function payLine(v) { return v.income ? v.income : v.role.pay; }
  function renderList() {
    var city = $("#fCity").value, cat = $("#fCat").value;
    var list = ALL.filter(function (v) { return (!city || v.city === city) && (!cat || v.cat === cat); });
    $("#vacCount").textContent = list.length + " " + plural(list.length, "вакансия", "вакансии", "вакансий");
    if (!list.length) { $("#vacList").innerHTML = '<p class="muted">По этим фильтрам вакансий нет. Оставьте анкету, и мы сообщим, когда место откроется.</p>'; return; }
    $("#vacList").innerHTML = list.map(function (v) {
      return '<article class="card vac" tabindex="0" data-id="' + v.id + '">' +
        '<span class="tag">' + esc(v.cat) + "</span>" +
        "<h3>" + esc(v.position) + "</h3>" +
        '<p class="where">' + esc(cityLabel(v)) + " · " + esc(v.displayClinic) + "</p>" +
        '<p class="pay">' + esc(payLine(v)) + "</p>" +
        '<span class="more">Подробнее →</span></article>';
    }).join("");
  }
  function openVacancy(id) {
    var v = ALL.filter(function (x) { return x.id === id; })[0]; if (!v) return;
    var meta = [cityLabel(v), v.displayClinic];
    if (v.displayAddress) meta.push(v.displayAddress);
    if (v.employment) meta.push(v.employment);
    if (v.schedule) meta.push(v.schedule);
    var li = function (a) { return "<ul>" + a.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>"; };
    $("#modalBody").innerHTML =
      '<p class="eyebrow">' + esc(v.cat) + "</p>" +
      '<h2 id="mTitle">' + esc(v.position) + "</h2>" +
      '<div class="meta">' + meta.map(function (m) { return "<span>" + esc(m) + "</span>"; }).join("") + "</div>" +
      "<h4>Условия оплаты</h4><p>" + esc(payLine(v)) + (v.income ? "" : ". Точный расчёт дохода (минимум, план, максимум) покажем на собеседовании.") + "</p>" +
      (v.role.duties.length ? "<h4>Чем предстоит заниматься</h4>" + li(v.role.duties) : "") +
      (v.role.req.length ? "<h4>Что мы ждём от кандидата</h4>" + li(v.role.req) : "") +
      "<h4>Как проходит вход в должность</h4>" + li(["Вводная встреча с руководителем клиники", "Обучение по стандартам сети", "Испытательный срок с наставником", "Полноценная работа в должности"]) +
      '<button class="btn" data-apply="' + v.id + '">Откликнуться на вакансию</button>' +
      '<p class="sign">Подбор ведёт HR-служба сети «Демократ»</p>';
    $("#modal").hidden = false; document.body.style.overflow = "hidden";
    history.replaceState(null, "", "#v-" + v.id);
  }
  function closeModal() { $("#modal").hidden = true; document.body.style.overflow = ""; if (/^#v-/.test(location.hash)) history.replaceState(null, "", location.pathname); }

  function applyFor(id) {
    var v = ALL.filter(function (x) { return x.id === id; })[0]; closeModal();
    if (v) {
      $("#formCity").value = v.city;
      var pos = $("#formPos"), match = FORM_POSITIONS.filter(function (p) { return v.position.toLowerCase().indexOf(p.toLowerCase()) !== -1; })[0];
      if (!match) { pos.add(new Option(v.position, v.position)); match = v.position; }
      pos.value = match; $("#formVacId").value = v.id + " | " + v.position + " | " + v.city + " | " + (v.clinic || "") + " | " + (v.format || "");
    }
    $("#apply").scrollIntoView({ behavior: "smooth" });
  }

  function renderContacts() {
    var c = CFG.contacts || {}, items = [];
    if (c.phone) items.push(["☎", "Телефон", c.phone, c.phoneHref || "tel:" + c.phone.replace(/[^+\d]/g, "")]);
    if (c.email) items.push(["✉", "Почта", c.email, "mailto:" + c.email]);
    if (c.telegram) items.push(["✈", "Telegram", "Написать в Telegram", c.telegram]);
    if (c.whatsapp) items.push(["◎", "WhatsApp", "Написать в WhatsApp", c.whatsapp]);
    if (c.vk) items.push(["В", "ВКонтакте", "Сообщество ВК", c.vk]);
    $("#contactList").innerHTML = items.map(function (i) { return '<a href="' + esc(i[3]) + '" target="_blank" rel="noopener"><span class="ci">' + i[0] + "</span><div><span>" + i[1] + "</span>" + esc(i[2]) + "</div></a>"; }).join("");
    if (CFG.mainSite) $("#mainSiteLink").href = CFG.mainSite;
    document.querySelectorAll(".respDays").forEach(function (e) { e.textContent = CFG.responseDays || 3; });
    $("#year").textContent = new Date().getFullYear();
  }

  function addJobPostingLD() {
    var today = new Date().toISOString().slice(0, 10);
    var data = ALL.map(function (v) {
      return { "@context": "https://schema.org", "@type": "JobPosting", title: v.position + ", " + v.city,
        description: "<p>" + v.position + " в стоматологическую клинику, " + v.city + ". " + v.role.pay + ".</p><ul>" + v.role.duties.map(function (d) { return "<li>" + d + "</li>"; }).join("") + "</ul>",
        datePosted: today, employmentType: "FULL_TIME",
        hiringOrganization: { "@type": "Organization", name: "Сеть стоматологических клиник «Демократ»", sameAs: CFG.mainSite },
        jobLocation: { "@type": "Place", address: { "@type": "PostalAddress", addressLocality: v.city, streetAddress: v.displayAddress || undefined, addressCountry: v.country === "Казахстан" ? "KZ" : "RU" } },
        directApply: true };
    });
    var s = document.createElement("script"); s.type = "application/ld+json"; s.textContent = JSON.stringify(data); document.head.appendChild(s);
  }

  // ---------- Форма ----------
  function setupForm() {
    var f = $("#applyForm"), msg = $("#formMsg");
    f.addEventListener("submit", function (e) {
      e.preventDefault(); msg.className = "form-msg"; msg.textContent = "";
      var bad = [];
      ["lastName", "firstName", "phone", "city", "position"].forEach(function (n) { var el = f.elements[n]; var ok = el.value.trim() !== ""; el.classList.toggle("invalid", !ok); if (!ok) bad.push(n); });
      var digits = f.elements.phone.value.replace(/\D/g, "");
      if (digits.length < 10) { f.elements.phone.classList.add("invalid"); bad.push("phone"); }
      if (!f.elements.consent.checked) bad.push("consent");
      if (bad.length) { msg.className = "form-msg err"; msg.textContent = bad.indexOf("consent") !== -1 && bad.length === 1 ? "Отметьте согласие на обработку персональных данных." : "Проверьте выделенные поля."; return; }
      if (f.elements.website.value) return; // бот
      var data = new URLSearchParams();
      ["lastName", "firstName", "phone", "email", "city", "position", "salary", "vacancyId"].forEach(function (n) { data.append(n, f.elements[n].value.trim()); });
      data.append("page", location.href); data.append("ts", new Date().toISOString());
      var btn = f.querySelector("button[type=submit]");
      if (!CFG.formEndpoint) { msg.className = "form-msg err"; msg.textContent = "Приём анкет ещё не подключён. Позвоните нам: " + ((CFG.contacts || {}).phone || ""); return; }
      btn.disabled = true; btn.textContent = "Отправляем…";
      fetch(CFG.formEndpoint, { method: "POST", mode: "no-cors", body: data })
        .then(function () {
          f.reset(); $("#formVacId").value = "";
          msg.className = "form-msg ok"; msg.textContent = "Спасибо! Заявка принята, мы свяжемся с вами в течение " + (CFG.responseDays || 3) + " рабочих дней.";
          if (window.ym && CFG.yandexMetrikaId) window.ym(CFG.yandexMetrikaId, "reachGoal", "apply");
        })
        .catch(function () { msg.className = "form-msg err"; msg.textContent = "Не удалось отправить. Проверьте интернет или позвоните нам: " + ((CFG.contacts || {}).phone || ""); })
        .then(function () { btn.disabled = false; btn.textContent = "Откликнуться"; });
    });
  }

  function setupMetrika() {
    var id = CFG.yandexMetrikaId; if (!id) return;
    (function (m, e, t, r, i, k, a) { m[i] = m[i] || function () { (m[i].a = m[i].a || []).push(arguments); }; m[i].l = 1 * new Date(); k = e.createElement(t), a = e.getElementsByTagName(t)[0], k.async = 1, k.src = r, a.parentNode.insertBefore(k, a); })(window, document, "script", "https://mc.yandex.ru/metrika/tag.js", "ym");
    window.ym(id, "init", { clickmap: true, trackLinks: true, accurateTrackBounce: true, webvisor: true });
  }

  // ---------- События ----------
  document.addEventListener("click", function (e) {
    var card = e.target.closest(".vac"); if (card) return openVacancy(card.dataset.id);
    if (e.target.closest("[data-close]")) return closeModal();
    var ap = e.target.closest("[data-apply]"); if (ap) return applyFor(ap.dataset.apply);
    if (e.target.closest(".nav a")) $("#nav").classList.remove("open");
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeModal();
    if (e.key === "Enter" && e.target.classList && e.target.classList.contains("vac")) openVacancy(e.target.dataset.id);
  });
  $("#burger").addEventListener("click", function () { $("#nav").classList.toggle("open"); });

  setupMetrika(); renderContacts(); setupForm();
  loadVacancies().then(function (list) {
    ALL = list;
    renderStats(); renderCities(); renderFilters(); renderList(); addJobPostingLD();
    var m = location.hash.match(/^#v-(.+)$/); if (m) openVacancy(m[1]);
  });
})();
