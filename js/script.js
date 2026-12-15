/* =========================================================
   script.js — вся логика сайта-портфолио.
   Сценарии:
   1) фильтр карточек работ по категории (событие click);
   2) добавление карточки (submit) и удаление (click) —
      createElement, append, remove;
   3) таблица: живой поиск (input), очистка по Esc (keydown),
      выделение строки по клику (click);
   4) форма обратной связи: проверка полей (submit + preventDefault),
      включение кнопки по галочке согласия (change).
   Стили меняем только через classList (добавляем/убираем классы).
   ========================================================= */

/* ---------- 1. ФИЛЬТР КАРТОЧЕК ---------- */

// Находим нужные элементы на странице
const filterButtons = document.querySelectorAll(".filter"); // все кнопки-фильтры
const cardsList = document.querySelector("#cards");          // список карточек (ul)
const cardsEmpty = document.querySelector("#cards-empty");   // текст «нет работ»

// Текущий выбранный фильтр. Запоминаем, чтобы новые карточки тоже фильтровались
let currentFilter = "all";

// Функция показывает только карточки выбранной категории
function applyFilter() {
    const cards = cardsList.querySelectorAll(".card"); // ищем заново: карточки могли добавить/удалить
    let visibleCount = 0;                              // сколько карточек видно

    cards.forEach(function (card) {
        // data-category из HTML читается через card.dataset.category
        if (currentFilter === "all" || card.dataset.category === currentFilter) {
            card.classList.remove("is-hidden"); // подходит — показываем
            visibleCount = visibleCount + 1;
        } else {
            card.classList.add("is-hidden");    // не подходит — прячем
        }
    });

    // Если ни одной карточки не видно — показываем сообщение
    cardsEmpty.hidden = visibleCount > 0;
}

// Вешаем обработчик клика на каждую кнопку фильтра
filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        // Снимаем «активность» со всех кнопок и ставим на нажатую
        filterButtons.forEach(function (btn) {
            btn.classList.remove("is-active");
        });
        button.classList.add("is-active");

        currentFilter = button.dataset.filter; // запоминаем категорию
        applyFilter();
    });
});

/* ---------- 2. ДОБАВЛЕНИЕ И УДАЛЕНИЕ КАРТОЧЕК ---------- */

const addForm = document.querySelector("#add-work");          // форма «Добавить работу»
const workTitle = document.querySelector("#work-title");      // поле названия
const workCategory = document.querySelector("#work-category"); // список категорий
const workAddButton = document.querySelector("#work-add");    // кнопка «Добавить»

// Кнопка «Добавить» включается, только когда в поле есть текст (событие input)
workTitle.addEventListener("input", function () {
    // trim() убирает пробелы по краям, чтобы нельзя было добавить «пустую» работу
    workAddButton.disabled = workTitle.value.trim() === "";
});

// Создание новой карточки из названия и категории
function createCard(title, category, categoryName) {
    // createElement создаёт элемент, которого ещё нет на странице
    const card = document.createElement("li");
    card.classList.add("card");
    card.dataset.category = category; // то же, что атрибут data-category

    const img = document.createElement("img");
    img.classList.add("card__img");
    img.src = "assets/images/work-new.webp";
    img.alt = "Значок новой работы";
    img.width = 640;
    img.height = 400;

    const body = document.createElement("div");
    body.classList.add("card__body");

    const tag = document.createElement("p");
    tag.classList.add("card__tag");
    tag.textContent = categoryName; // textContent вставляет текст безопасно, как обычный текст

    const heading = document.createElement("h3");
    heading.classList.add("card__title");
    heading.textContent = title;

    const text = document.createElement("p");
    text.classList.add("card__text");
    text.textContent = "Новая работа, добавлена вручную.";

    const deleteButton = document.createElement("button");
    deleteButton.classList.add("card__delete");
    deleteButton.type = "button";
    deleteButton.textContent = "Удалить";

    // append вкладывает элементы друг в друга: body ← тег, заголовок, текст, кнопка
    body.append(tag, heading, text, deleteButton);
    card.append(img, body);
    return card;
}

// Отправка формы добавления (кнопка или Enter в поле)
addForm.addEventListener("submit", function (event) {
    event.preventDefault(); // страница не перезагружается

    const title = workTitle.value.trim();
    if (title === "") {
        return; // пустое название не добавляем
    }

    // Текст выбранного пункта списка, например «Дизайн»
    const categoryName = workCategory.options[workCategory.selectedIndex].textContent;
    const newCard = createCard(title, workCategory.value, categoryName);
    cardsList.append(newCard); // добавляем карточку в конец списка

    // Очищаем форму и снова выключаем кнопку
    workTitle.value = "";
    workAddButton.disabled = true;
    applyFilter(); // новая карточка тоже подчиняется текущему фильтру
});

// Удаление: один обработчик на весь список (делегирование событий).
// Так кнопка «Удалить» работает и у карточек, добавленных позже.
cardsList.addEventListener("click", function (event) {
    // closest ищет ближайшую кнопку удаления от места клика
    const deleteButton = event.target.closest(".card__delete");
    if (deleteButton) {
        deleteButton.closest(".card").remove(); // remove убирает карточку со страницы
        applyFilter();                          // проверяем, не стал ли список пустым
    }
});

/* ---------- 3. ТАБЛИЦА: ПОИСК И ВЫДЕЛЕНИЕ СТРОКИ ---------- */

const tableSearch = document.querySelector("#table-search");
const tableRows = document.querySelectorAll("#practice-table tbody tr");
const tableEmpty = document.querySelector("#table-empty");

// Показываем только строки, в тексте которых есть введённое слово
function filterTable() {
    const query = tableSearch.value.trim().toLowerCase(); // toLowerCase — поиск без учёта регистра
    let found = 0;

    tableRows.forEach(function (row) {
        const rowText = row.textContent.toLowerCase();
        if (rowText.includes(query)) {
            row.classList.remove("is-hidden");
            found = found + 1;
        } else {
            row.classList.add("is-hidden");
        }
    });

    tableEmpty.hidden = found > 0;
}

// Событие input срабатывает на каждый введённый символ — «живой» поиск
tableSearch.addEventListener("input", filterTable);

// Событие keydown: клавиша Escape очищает поиск
tableSearch.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        tableSearch.value = "";
        filterTable();
    }
});

// Клик по строке включает и выключает её выделение (toggle)
tableRows.forEach(function (row) {
    row.addEventListener("click", function () {
        row.classList.toggle("is-selected");
    });
});

/* ---------- 4. ФОРМА ОБРАТНОЙ СВЯЗИ ---------- */

const contactForm = document.querySelector("#contact-form");
const agree = document.querySelector("#agree");           // галочка согласия
const submitButton = document.querySelector("#submit");   // кнопка «Отправить»
const formStatus = document.querySelector("#form-status"); // итоговое сообщение

// Пока нет согласия — кнопка «Отправить» выключена (disabled)
agree.addEventListener("change", function () {
    submitButton.disabled = !agree.checked;
});

// Показывает ошибку у поля: красная рамка + текст под полем
function setError(field, message) {
    const errorText = document.querySelector("#" + field.id + "-error");
    if (message) {
        field.classList.add("is-invalid");
    } else {
        field.classList.remove("is-invalid");
    }
    errorText.textContent = message; // пустая строка — ошибки нет
}

// Проверяет все поля. Возвращает true, если ошибок нет
function validateForm() {
    const name = contactForm.elements.name;
    const email = contactForm.elements.email;
    const age = contactForm.elements.age;
    const topic = contactForm.elements.topic;
    const message = contactForm.elements.message;
    let isValid = true;

    // Имя: не короче 2 символов
    if (name.value.trim().length < 2) {
        setError(name, "Введите имя (не короче 2 букв).");
        isValid = false;
    } else {
        setError(name, "");
    }

    // Почта: проверка формата регулярным выражением «текст@текст.текст»
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.value.trim())) {
        setError(email, "Введите почту в формате name@mail.ru.");
        isValid = false;
    } else {
        setError(email, "");
    }

    // Возраст: число в пределах min и max из HTML
    const ageNumber = Number(age.value);
    if (age.value === "" || ageNumber < Number(age.min) || ageNumber > Number(age.max)) {
        setError(age, "Укажите возраст от " + age.min + " до " + age.max + ".");
        isValid = false;
    } else {
        setError(age, "");
    }

    // Тема: должен быть выбран пункт (у первого пункта value пустой)
    if (topic.value === "") {
        setError(topic, "Выберите тему.");
        isValid = false;
    } else {
        setError(topic, "");
    }

    // Сообщение: не короче 10 символов
    if (message.value.trim().length < 10) {
        setError(message, "Напишите сообщение (от 10 символов).");
        isValid = false;
    } else {
        setError(message, "");
    }

    return isValid;
}

// Событие submit: проверяем форму вместо обычной отправки
contactForm.addEventListener("submit", function (event) {
    event.preventDefault(); // без этого страница перезагрузится

    formStatus.classList.remove("is-success", "is-error");

    if (validateForm()) {
        // Успех: сообщение зелёным, форма очищается, кнопка снова выключена
        formStatus.textContent = "Спасибо! Сообщение отправлено.";
        formStatus.classList.add("is-success");
        contactForm.reset();
        submitButton.disabled = true;
    } else {
        // Ошибка: сообщение красным, у неверных полей видны подсказки
        formStatus.textContent = "Проверьте поля, отмеченные красным.";
        formStatus.classList.add("is-error");
    }
});
