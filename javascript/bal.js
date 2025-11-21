let currentYear, currentMonth;

// Обновление заголовка календаря
function updateCalendarTitle(year, month) {
    const months = [
        "Январь","Февраль","Март","Апрель","Май","Июнь",
        "Июль","Август","Сентябрь","Октябрь","Ноябрь","Декабрь"
    ];
    document.getElementById("calendarTitle").textContent = `${months[month]} ${year}`;
}

// Создание календаря
function createCalendar(year, month, balls) {
    const calendar = document.getElementById("calendar");
    calendar.innerHTML = "";

    updateCalendarTitle(year, month);

    const firstDay = new Date(year, month, 1).getDay();
    const correctedFirstDay = firstDay === 0 ? 7 : firstDay;
    const totalDays = new Date(year, month + 1, 0).getDate();

    // пустые клетки перед началом месяца
    for (let i = 1; i < correctedFirstDay; i++) {
        calendar.innerHTML += `<div></div>`;
    }

    for (let day = 1; day <= totalDays; day++) {
        const cell = document.createElement("div");
        cell.className = "calendar-day";

        const dateStr = `${year}-${String(month+1).padStart(2,"0")}-${String(day).padStart(2,"0")}`;

        const events = balls.filter(b => b.date === dateStr);

        // вывод числа
        cell.innerHTML = `<span class="day-number">${day}</span>`;

        // если есть события — добавляем инфо
        if (events.length > 0) {
            cell.classList.add("event");

            events.forEach(ev => {
                cell.innerHTML += `
                    <div class="day-info">
                        <div class="day-group">${ev.group || ""}</div>
                        <div class="day-participants">👥 ${ev.participants || 0}</div>
                    </div>
                `;
            });
        }

        cell.onclick = () => showEvents(dateStr, balls);
        calendar.appendChild(cell);
    }
}

// Показ событий выбранного дня
function showEvents(dateStr, balls) {
    const list = document.getElementById("eventsList");
    list.innerHTML = "";

    const events = balls.filter(b => b.date === dateStr);

    if (events.length === 0) {
        list.innerHTML = "<p>На этот день ничего нет</p>";
        return;
    }

    events.forEach(ev => {
        list.innerHTML += `
            <div class="ball-card">
                <h3>${ev.title}</h3>
                <p>📅 ${ev.date}</p>
                <p>📍 ${ev.location}</p>
                <p>🧩 Группа: <b>${ev.group || "—"}</b></p>
                <p>👥 Участников: <b>${ev.participants || 0}</b></p>
                ${ev.description ? `<p>${ev.description}</p>` : ""}
                <img src="${ev.image}" alt="${ev.title}" style="width:100%;border-radius:10px;margin-top:10px;" />
            </div>
        `;
    });
}

// Показ карточек мест проведения
function showVenues(balls) {
    const container = document.querySelector(".venues-grid");
    container.innerHTML = "";

    const locationsSet = new Set();
    const uniqueBalls = balls.filter(ball => {
        if (!locationsSet.has(ball.location)) {
            locationsSet.add(ball.location);
            return true;
        }
        return false;
    });

    uniqueBalls.forEach(ball => {
        container.innerHTML += `
            <div class="venue-card">
                <img src="${ball.image}" alt="${ball.title}" />
                <h3>${ball.title}</h3>
                <p>📍 ${ball.location}</p>
            </div>
        `;
    });
}

// Загрузка данных из JSON
async function loadBalls() {
    const response = await fetch("../data/balls.json");
    return await response.json();
}

// Инициализация календаря и карточек
(async function initCalendar() {
    const balls = await loadBalls();

    const now = new Date();
    currentYear = now.getFullYear();
    currentMonth = now.getMonth();

    createCalendar(currentYear, currentMonth, balls);
    showVenues(balls);

    document.getElementById("prevMonth").onclick = () => {
        currentMonth--;
        if (currentMonth < 0) {
            currentMonth = 11;
            currentYear--;
        }
        createCalendar(currentYear, currentMonth, balls);
        showVenues(balls);
    };

    document.getElementById("nextMonth").onclick = () => {
        currentMonth++;
        if (currentMonth > 11) {
            currentMonth = 0;
            currentYear++;
        }
        createCalendar(currentYear, currentMonth, balls);
        showVenues(balls);
    };
})();
