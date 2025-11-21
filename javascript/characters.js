// ================================
// Загрузка персонажей из JSON
// ================================
async function loadCharacters() {
    try {
        const response = await fetch("../data/characters.json");
        if (!response.ok) throw new Error("Не удалось загрузить JSON");
        return await response.json();
    } catch (err) {
        console.error(err);
        return [];
    }
}

// ================================
// Генерация фильтров
// ================================
function generateCharacterFilters(characters) {
    const famFilter = document.getElementById("filterFamily");
    const statusFilter = document.getElementById("filterStatus");

    const families = new Set();
    const statuses = new Set();

    characters.forEach(c => {
        families.add(c.family);
        statuses.add(c.status);
    });

    families.forEach(f => {
        famFilter.innerHTML += `<option value="${f}">${f}</option>`;
    });

    statuses.forEach(s => {
        statusFilter.innerHTML += `<option value="${s}">${s}</option>`;
    });
}

// ================================
// Отображение карточек
// ================================
function displayCharacters(characters) {
    const grid = document.getElementById("charactersGrid");
    const famFilter = document.getElementById("filterFamily").value;
    const statusFilter = document.getElementById("filterStatus").value;
    const search = document.getElementById("searchCharacter").value.toLowerCase();

    grid.innerHTML = "";

    const filtered = characters.filter(c => {
        return (famFilter === "all" || c.family === famFilter) &&
               (statusFilter === "all" || c.status === statusFilter) &&
               c.name.toLowerCase().includes(search);
    });

    if (filtered.length === 0) {
        grid.innerHTML = "<p>Персонажи не найдены</p>";
        return;
    }

    filtered.forEach(c => {
        grid.innerHTML += `
            <div class="character-card">
                <img src="${c.image}" alt="${c.name}">
                <h3>${c.name}</h3>
                <p><b>Семья:</b> ${c.family}</p>
                <p><b>Статус:</b> ${c.status}</p>
                <p><b>Возраст:</b> ${c.age}</p>
                <p class="bio">${c.bio}</p>
            </div>
        `;
    });
}

// ================================
// Инициализация
// ================================
(async function initCharacters() {
    const characters = await loadCharacters();
    console.log("Loaded characters:", characters);

    generateCharacterFilters(characters);
    displayCharacters(characters);

    document.getElementById("filterFamily").onchange = () => displayCharacters(characters);
    document.getElementById("filterStatus").onchange = () => displayCharacters(characters);
    document.getElementById("searchCharacter").oninput = () => displayCharacters(characters);
})();





////////////////


