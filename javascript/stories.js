// ================================
// Загрузка историй из JSON
// ================================
async function loadStories() {
    try {
        const response = await fetch("../data/stories.json");
        if (!response.ok) throw new Error("Не удалось загрузить JSON");
        return await response.json();
    } catch (err) {
        console.error(err);
        return [];
    }
}

// ================================
// Отображение карточек историй
// ================================
function displayStories(stories) {
    const grid = document.getElementById("storiesGrid");
    grid.innerHTML = "";

    if (stories.length === 0) {
        grid.innerHTML = "<p>Истории не найдены</p>";
        return;
    }

    stories.forEach((story, index) => {
        const card = document.createElement("div");
        card.className = "story-card";

        card.innerHTML = `
            <img src="${story.image}" alt="${story.title}">
            <h3>${story.title}</h3>
            <p>${story.date}</p>
        `;

        card.addEventListener("click", () => openStory(stories, index));
        grid.appendChild(card);
    });
}

// ================================
// Открытие полной информации о бале
// ================================
const storyDetailContainer = document.getElementById("storyDetail");

function openStory(stories, index) {
    const story = stories[index];

    storyDetailContainer.innerHTML = `
        <button class="close-detail" id="closeDetail">&times;</button>
        <h2>${story.title}</h2>
        <p><b>Дата:</b> ${story.date}</p>
        <p><b>Место:</b> ${story.location}</p>
        <p><b>Тема бала:</b> ${story.theme || "Не указано"}</p>
        <p><b>Количество гостей:</b> ${story.guestsCount || "Не указано"}</p>
        <p><b>Главный гость вечера:</b> ${story.mainGuest || "Не указано"}</p>
        <p><b>Меню угощений:</b> ${story.menu ? story.menu.join(", ") : "Не указано"}</p>
        <p>${story.description}</p>
        ${story.video ? `<iframe width="100%" height="360" src="${story.video}" frameborder="0" allowfullscreen></iframe>` : ""}
        ${story.image ? `<img src="${story.image}" alt="${story.title}" class="detail-image">` : ""}
    `;

    storyDetailContainer.style.display = "block";

    const closeBtn = document.getElementById("closeDetail");
    closeBtn.addEventListener("click", () => {
        storyDetailContainer.style.display = "none";
    });
}

// ================================
// Инициализация
// ================================
(async function initStories() {
    const stories = await loadStories();
    displayStories(stories);
})();
