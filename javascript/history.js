// Загружаем истории из JSON
async function loadStories() {
    const response = await fetch("../data/stories.json");
    return await response.json();
}

let stories = {}; // сюда после загрузки попадут истории

const storyModal = document.getElementById("storyModal");
const storyTitle = document.getElementById("storyTitle");
const storyText = document.getElementById("storyText");
const closeStoryModal = document.getElementById("closeStoryModal");

// Инициализация
(async function initStories() {
    stories = await loadStories();

    document.querySelectorAll(".show-story").forEach(btn => {
        btn.addEventListener("click", e => {
            const id = e.target.closest(".couple-card").dataset.id;

            storyTitle.textContent = stories[id].title;
            storyText.textContent = stories[id].text;

            storyModal.classList.add("active");
        });
    });
})();

// Закрытие модалки
closeStoryModal.addEventListener("click", () => {
    storyModal.classList.remove("active");
});

window.addEventListener("click", (e) => {
    if (e.target === storyModal) storyModal.classList.remove("active");
});
