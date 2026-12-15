/* =========================================================
   script.js — тут вся моя логика для сайта-портфолио.
   Что я тут сделал:
   1) фильтр карточек работ по категории (событие click);
   2) добавление карточки (input, keydown, submit) и удаление (click),
      для этого я использовал createElement, append и remove;
   3) выделение строки таблицы по клику (click);
   4) форма обратной связи: проверяю поля (submit и preventDefault),
      а кнопку включаю по галочке согласия (change).
   Внешний вид я меняю только через classList: добавляю и убираю классы.
   ========================================================= */

/* ---------- 1. ФИЛЬТР КАРТОЧЕК ---------- */

// Сначала нахожу на странице нужные мне элементы
const filterButtons = document.querySelectorAll(".filter"); // беру все кнопки-фильтры сразу, получится список
const cardsList = document.querySelector("#cards"); // нахожу список карточек (это ul), по id
const cardsEmpty = document.querySelector("#cards-empty"); // нахожу текст «нет работ», он нужен для пустой категории

// Тут храню выбранный фильтр, чтобы новые карточки тоже фильтровались
let currentFilter = "all"; // в начале выбрано «все», поэтому показываю всё

// Эта функция показывает только карточки выбранной категории
function applyFilter() { // объявляю функцию applyFilter, вызывать её буду в нескольких местах
    const cards = cardsList.querySelectorAll(".card"); // ищу карточки каждый раз заново, потому что их могли добавить или удалить
    let visibleCount = 0; // тут считаю, сколько карточек осталось видно

    cards.forEach(function (card) { // прохожу по каждой карточке по очереди
        // Категорию карточки беру из data-category в HTML, в JS это card.dataset.category
        if (currentFilter === "all" || card.dataset.category === currentFilter) { // показываю, если выбраны все или категория карточки совпала с фильтром
            card.classList.remove("is-hidden"); // карточка подходит, поэтому убираю класс, который её прячет
            visibleCount = visibleCount + 1; // прибавляю единицу к счётчику видимых карточек
        } else { // иначе, то есть карточка не подходит
            card.classList.add("is-hidden"); // добавляю класс, который прячет карточку
        }
    });

    // Если ни одной карточки не видно, показываю сообщение
    cardsEmpty.hidden = visibleCount > 0; // hidden равно true, когда видимых больше нуля, и сообщение скрыто
}

// Вешаю обработчик клика на каждую кнопку фильтра
filterButtons.forEach(function (button) { // перебираю все кнопки-фильтры
    button.addEventListener("click", function () { // на текущую кнопку вешаю обработчик клика
        // Сначала снимаю «активность» со всех кнопок, а потом ставлю её на нажатую
        filterButtons.forEach(function (btn) { // снова перебираю все кнопки
            btn.classList.remove("is-active"); // убираю у кнопки класс активной
        });
        button.classList.add("is-active"); // ставлю класс активной только на ту кнопку, на которую нажали

        currentFilter = button.dataset.filter; // запоминаю категорию из data-filter нажатой кнопки
        applyFilter(); // вызываю фильтр, чтобы страница сразу обновилась
    });
});

/* ---------- 2. ДОБАВЛЕНИЕ И УДАЛЕНИЕ КАРТОЧЕК ---------- */

const addForm = document.querySelector("#add-work"); // нахожу форму «Добавить работу»
const workTitle = document.querySelector("#work-title"); // нахожу поле, куда вводят название
const workCategory = document.querySelector("#work-category"); // нахожу выпадающий список категорий
const workAddButton = document.querySelector("#work-add"); // нахожу кнопку «Добавить»

// Кнопка «Добавить» включается, только когда в поле есть текст (событие input)
workTitle.addEventListener("input", function () { // вешаю обработчик на ввод текста в поле названия
    // trim() убирает пробелы по краям, чтобы нельзя было добавить «пустую» работу
    workAddButton.disabled = workTitle.value.trim() === ""; // кнопка выключена, если после обрезки пробелов поле пустое
});

// Событие keydown: если нажать Escape, поле названия очищается
workTitle.addEventListener("keydown", function (event) { // вешаю обработчик на нажатие клавиши в поле названия
    if (event.key === "Escape") { // проверяю, что нажали именно Escape
        workTitle.value = ""; // очищаю поле
        workAddButton.disabled = true; // выключаю кнопку, потому что поле теперь пустое
    }
});

// Тут создаю новую карточку из названия и категории
function createCard(title, category, categoryName) { // функция принимает название, код категории и её название для подписи
    // createElement создаёт элемент, которого ещё нет на странице
    const card = document.createElement("li"); // создаю элемент li, это будет сама карточка
    card.classList.add("card"); // добавляю ему класс card, чтобы работали мои стили
    card.dataset.category = category; // записываю категорию в data-category, как в HTML у остальных карточек

    const img = document.createElement("img"); // создаю картинку
    img.classList.add("card__img"); // даю картинке класс для стилей
    img.src = "assets/images/work-new.webp"; // указываю путь к картинке для новой работы
    img.alt = "Значок новой работы"; // пишу описание картинки для скринридера
    img.width = 640; // задаю ширину картинки, чтобы страница не прыгала при загрузке
    img.height = 400; // задаю высоту картинки по той же причине

    const body = document.createElement("div"); // создаю div, в нём будет весь текст карточки
    body.classList.add("card__body"); // даю ему класс card__body

    const heading = document.createElement("h3"); // создаю заголовок третьего уровня
    heading.classList.add("card__title"); // даю заголовку класс card__title
    heading.textContent = title; // вставляю название через textContent, так оно попадает как обычный текст и теги не сработают

    const text = document.createElement("p"); // создаю абзац с подписью
    text.classList.add("card__text"); // даю абзацу класс card__text
    text.textContent = categoryName; // в подпись пишу название категории, например «Дизайн»

    const deleteButton = document.createElement("button"); // создаю кнопку удаления
    deleteButton.classList.add("card__delete"); // даю кнопке класс card__delete
    deleteButton.type = "button"; // ставлю тип button, чтобы она не отправляла форму
    deleteButton.textContent = "Удалить"; // пишу на кнопке слово «Удалить»

    // append вкладывает элементы друг в друга: в body кладу заголовок, текст и кнопку
    body.append(heading, text, deleteButton); // собираю содержимое карточки в одном div
    card.append(img, body); // в саму карточку кладу картинку и этот div
    return card; // возвращаю готовую карточку туда, откуда вызвали функцию
}

// Тут обрабатываю отправку формы добавления (кнопка или Enter в поле)
addForm.addEventListener("submit", function (event) { // вешаю обработчик на событие submit формы
    event.preventDefault(); // отменяю обычную отправку, чтобы страница не перезагружалась

    const title = workTitle.value.trim(); // беру название и обрезаю пробелы по краям
    if (title === "") { // проверяю, не пустое ли название
        return; // выхожу из функции, пустое название я не добавляю
    }

    // Беру текст выбранного пункта списка, например «Дизайн»
    const categoryName = workCategory.options[workCategory.selectedIndex].textContent; // по номеру выбранного пункта достаю его текст
    const newCard = createCard(title, workCategory.value, categoryName); // создаю карточку через свою функцию, код категории беру из value списка
    cardsList.append(newCard); // добавляю карточку в конец списка

    // Очищаю форму и снова выключаю кнопку
    workTitle.value = ""; // очищаю поле названия
    workAddButton.disabled = true; // выключаю кнопку «Добавить»
    applyFilter(); // применяю фильтр, чтобы новая карточка подчинялась текущему выбору
});

// Удаление: вешаю один обработчик на весь список (это делегирование событий).
// Так кнопка «Удалить» работает и у тех карточек, которые я добавил позже.
cardsList.addEventListener("click", function (event) { // вешаю обработчик клика на весь список карточек
    // closest ищет ближайшую кнопку удаления от места, куда кликнули
    const deleteButton = event.target.closest(".card__delete"); // ищу кнопку удаления, если кликнули не по ней, будет null
    if (deleteButton) { // если нашёл кнопку, значит клик был по ней
        deleteButton.closest(".card").remove(); // нахожу карточку этой кнопки и убираю её со страницы через remove
        applyFilter(); // проверяю, не стал ли список пустым
    }
});

/* ---------- 3. ТАБЛИЦА: ВЫДЕЛЕНИЕ СТРОКИ ПО КЛИКУ ---------- */

// Беру все строки с данными (tr внутри tbody), шапку не трогаю
const tableRows = document.querySelectorAll("#practice-table tbody tr"); // нахожу строки по селектору, получается список

// Клик по строке включает и выключает её выделение.
// toggle сам решает: если класса нет, он добавит его, а если есть, уберёт
tableRows.forEach(function (row) { // перебираю все строки таблицы
    row.addEventListener("click", function () { // на каждую строку вешаю обработчик клика
        row.classList.toggle("is-selected"); // переключаю класс выделения у этой строки
    });
});

/* ---------- 4. ФОРМА ОБРАТНОЙ СВЯЗИ ---------- */

const contactForm = document.querySelector("#contact-form"); // нахожу форму обратной связи
const agree = document.querySelector("#agree"); // нахожу галочку согласия
const submitButton = document.querySelector("#submit"); // нахожу кнопку «Отправить»
const formStatus = document.querySelector("#form-status"); // нахожу абзац для итогового сообщения

// Пока нет согласия, кнопка «Отправить» выключена (disabled)
agree.addEventListener("change", function () { // вешаю обработчик на изменение галочки
    submitButton.disabled = !agree.checked; // кнопка выключена, когда галочка не стоит
});

// Эта функция показывает ошибку у поля: красная рамка и текст под полем
function setError(field, message) { // принимаю поле и текст ошибки
    const errorText = document.querySelector("#" + field.id + "-error"); // нахожу абзац для ошибки по id поля плюс «-error»
    if (message) { // если текст ошибки есть
        field.classList.add("is-invalid"); // добавляю полю красную рамку через класс
    } else { // иначе, то есть ошибки нет
        field.classList.remove("is-invalid"); // убираю красную рамку
    }
    errorText.textContent = message; // пишу текст ошибки под полем, пустая строка значит ошибки нет
}

// Эта функция проверяет все поля и возвращает true, если ошибок нет
function validateForm() { // объявляю функцию проверки всей формы
    const name = contactForm.elements.name; // беру поле имени из формы
    const email = contactForm.elements.email; // беру поле почты
    const age = contactForm.elements.age; // беру поле возраста
    const topic = contactForm.elements.topic; // беру выпадающий список темы
    const message = contactForm.elements.message; // беру поле сообщения
    let isValid = true; // сначала считаю, что всё верно, а при первой ошибке поменяю на false

    // Имя: не короче 2 символов
    if (name.value.trim().length < 2) { // смотрю длину имени без пробелов по краям
        setError(name, "Введите имя (не короче 2 букв)."); // показываю ошибку у поля имени
        isValid = false; // запоминаю, что форма неверная
    } else { // иначе, то есть имя нормальное
        setError(name, ""); // убираю ошибку, если она осталась с прошлого раза
    }

    // Почта: проверяю формат регулярным выражением «текст@текст.текст»
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // записываю шаблон: без пробелов и @, потом @, потом точка и ещё текст
    if (!emailPattern.test(email.value.trim())) { // если почта не подходит под шаблон
        setError(email, "Введите почту в формате name@mail.ru."); // показываю ошибку у поля почты
        isValid = false; // запоминаю, что форма неверная
    } else { // иначе, то есть почта нормальная
        setError(email, ""); // убираю ошибку у почты
    }

    // Возраст: число в пределах min и max, которые я задал в HTML
    const ageNumber = Number(age.value); // превращаю введённый текст в число
    if (age.value === "" || ageNumber < Number(age.min) || ageNumber > Number(age.max)) { // ошибка, если поле пустое, число меньше минимума или больше максимума
        setError(age, "Укажите возраст от " + age.min + " до " + age.max + "."); // в ошибку подставляю границы прямо из атрибутов min и max
        isValid = false; // запоминаю, что форма неверная
    } else { // иначе, то есть возраст нормальный
        setError(age, ""); // убираю ошибку у возраста
    }

    // Тема: должен быть выбран пункт (у первого пункта value пустой)
    if (topic.value === "") { // если value пустой, значит выбран первый пункт «Выберите тему»
        setError(topic, "Выберите тему."); // показываю ошибку у списка темы
        isValid = false; // запоминаю, что форма неверная
    } else { // иначе, то есть тема выбрана
        setError(topic, ""); // убираю ошибку у темы
    }

    // Сообщение: не короче 10 символов
    if (message.value.trim().length < 10) { // смотрю длину сообщения без пробелов по краям
        setError(message, "Напишите сообщение (от 10 символов)."); // показываю ошибку у поля сообщения
        isValid = false; // запоминаю, что форма неверная
    } else { // иначе, то есть сообщение нормальное
        setError(message, ""); // убираю ошибку у сообщения
    }

    return isValid; // возвращаю итог: true, если ошибок не было, и false, если были
}

// Событие submit: проверяю форму вместо обычной отправки
contactForm.addEventListener("submit", function (event) { // вешаю обработчик на отправку формы обратной связи
    event.preventDefault(); // без этой строки страница бы перезагрузилась

    formStatus.classList.remove("is-success", "is-error"); // убираю старые классы итогового сообщения, чтобы цвета не наложились

    if (validateForm()) { // запускаю проверку и смотрю, всё ли верно
        // Успех: сообщение зелёное, форма очищается, кнопка снова выключена
        formStatus.textContent = "Спасибо! Сообщение отправлено."; // пишу текст об успехе
        formStatus.classList.add("is-success"); // добавляю класс, который красит сообщение в зелёный
        addMessage(readMessage()); // беру данные из формы, добавляю карточку сообщения в список и сохраняю
        contactForm.reset(); // очищаю все поля формы
        submitButton.disabled = true; // снова выключаю кнопку «Отправить»
    } else { // иначе, то есть есть ошибки
        // Ошибка: сообщение красное, а у неверных полей видны подсказки
        formStatus.textContent = "Проверьте поля, отмеченные красным."; // пишу текст, что нужно проверить поля
        formStatus.classList.add("is-error"); // добавляю класс, который красит сообщение в красный
    }
});


/* ---------- 5. ОТПРАВЛЕННЫЕ СООБЩЕНИЯ ----------
   Сервера у сайта нет, поэтому сообщение я «отправляю» в список под формой
   и сохраняю этот список в localStorage браузера, чтобы он не пропадал после перезагрузки. */

const messagesList = document.querySelector("#messages"); // нахожу пустой список для сообщений
const messagesTitle = document.querySelector("#messages-title"); // нахожу заголовок «Отправленные сообщения»
const STORAGE_KEY = "portfolio-messages"; // имя, под которым список хранится в localStorage
let messages = loadMessages(); // при загрузке страницы достаю сохранённые сообщения

// Эта функция достаёт массив сообщений из localStorage
function loadMessages() { // объявляю функцию чтения
    try { // try нужен, потому что в некоторых браузерах localStorage может быть запрещён
        const saved = localStorage.getItem(STORAGE_KEY); // беру сохранённую строку по ключу
        if (saved) { // если что-то сохранено
            return JSON.parse(saved); // превращаю строку обратно в массив и возвращаю
        }
    } catch (error) { // если чтение не получилось
        // ничего не делаю, просто начну с пустого списка
    }
    return []; // если сохранений нет, возвращаю пустой массив
}

// Эта функция сохраняет массив сообщений в localStorage
function saveMessages() { // объявляю функцию сохранения
    try { // снова try на случай, если хранилище недоступно
        localStorage.setItem(STORAGE_KEY, JSON.stringify(messages)); // превращаю массив в строку и сохраняю по ключу
    } catch (error) { // если сохранить не получилось
        // список всё равно останется на странице до перезагрузки
    }
}

// Эта функция собирает данные из полей формы в один объект
function readMessage() { // объявляю функцию
    const topic = contactForm.elements.topic; // беру выпадающий список темы
    return { // возвращаю объект с данными сообщения
        id: Date.now(), // номер сообщения — текущее время в миллисекундах, он у всех разный
        name: contactForm.elements.name.value.trim(), // имя без пробелов по краям
        email: contactForm.elements.email.value.trim(), // почта без пробелов по краям
        topic: topic.options[topic.selectedIndex].textContent, // беру текст выбранной темы, а не value
        text: contactForm.elements.message.value.trim() // текст сообщения без пробелов по краям
    }; // конец объекта
}

// Эта функция создаёт карточку сообщения и возвращает её
function createMessage(item) { // принимаю объект сообщения
    const li = document.createElement("li"); // создаю пункт списка
    li.className = "message"; // даю ему класс карточки сообщения
    li.dataset.id = item.id; // запоминаю номер сообщения в data-id, чтобы потом удалить именно его

    const body = document.createElement("div"); // создаю блок для текста
    const meta = document.createElement("p"); // создаю абзац «имя, почта, тема»
    meta.className = "message__meta"; // даю ему серый мелкий стиль
    meta.textContent = item.name + ", " + item.email + " — " + item.topic; // пишу имя, почту и тему через textContent, чтобы чужой текст не стал HTML
    const text = document.createElement("p"); // создаю абзац с самим сообщением
    text.className = "message__text"; // даю ему класс текста
    text.textContent = item.text; // пишу текст сообщения
    body.append(meta, text); // кладу оба абзаца в блок текста

    const button = document.createElement("button"); // создаю кнопку удаления
    button.className = "card__delete"; // беру тот же стиль, что у кнопки удаления работ
    button.type = "button"; // тип button, чтобы кнопка ничего не отправляла
    button.textContent = "Удалить"; // надпись на кнопке

    li.append(body, button); // кладу текст и кнопку в карточку
    return li; // возвращаю готовую карточку
}

// Эта функция показывает заголовок, только когда в списке есть сообщения
function updateMessagesTitle() { // объявляю функцию
    messagesTitle.hidden = messages.length === 0; // если сообщений ноль, прячу заголовок, иначе показываю
}

// Эта функция добавляет новое сообщение: в массив, в localStorage и на страницу
function addMessage(item) { // принимаю объект сообщения
    messages.push(item); // добавляю сообщение в конец массива
    saveMessages(); // сохраняю обновлённый массив
    messagesList.append(createMessage(item)); // создаю карточку и добавляю её в конец списка
    updateMessagesTitle(); // показываю заголовок, раз сообщение появилось
}

// Удаление сообщения: один обработчик на весь список (делегирование, как у карточек работ)
messagesList.addEventListener("click", function (event) { // вешаю обработчик клика на список сообщений
    const button = event.target.closest(".card__delete"); // ищу, была ли нажата кнопка «Удалить»
    if (!button) { // если клик был не по кнопке
        return; // выхожу и ничего не делаю
    }
    const li = button.closest(".message"); // нахожу карточку, в которой эта кнопка
    messages = messages.filter(function (item) { // оставляю в массиве все сообщения, кроме удаляемого
        return String(item.id) !== li.dataset.id; // сравниваю номера как строки, потому что data-id всегда строка
    });
    saveMessages(); // сохраняю массив без удалённого сообщения
    li.remove(); // убираю карточку со страницы
    updateMessagesTitle(); // если сообщений не осталось, прячу заголовок
});

// При загрузке страницы вывожу все сохранённые сообщения
messages.forEach(function (item) { // перебираю сохранённые сообщения
    messagesList.append(createMessage(item)); // для каждого создаю карточку и добавляю в список
});
updateMessagesTitle(); // показываю или прячу заголовок в зависимости от количества сообщений
