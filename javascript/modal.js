
    // =====================
    // МОДАЛЬНОЕ ОКНО
    // =====================
    const openModalBtn = document.getElementById('openModal');
    const modal = document.getElementById('invitationModal');
    const closeModalBtn = document.getElementById('closeModal');

    const step1 = document.getElementById('step1');
    const step2 = document.getElementById('step2');
    const step3 = document.getElementById('step3');

    const stepDots = [
        document.getElementById('step1Dot'),
        document.getElementById('step2Dot'),
        document.getElementById('step3Dot')
    ];

    if (modal) {
        const ballsData = {
            spring: { title: "Весенний Бал Расцвета", date: "15 апреля 2024", location: "Сады Кенсингтона, Лондон" },
            summer: { title: "Летний Бал Морской Пены", date: "20 июля 2024", location: "Брайтон Пэвильон, Брайтон" },
            autumn: { title: "Осенний Бал Золотых Листьев", date: "12 октября 2024", location: "Хэмптон-Корт, Лондон" },
            winter: { title: "Зимний Бал Серебряных Снежинок", date: "15 декабря 2024", location: "Бленхеймский дворец, Оксфордшир" }
        };

        let guestData = { name: '', email: '', selectedBall: null };

        function showStep(stepNumber) {
            [step1, step2, step3].forEach(step => step.classList.remove('active'));
            stepDots.forEach(dot => dot.classList.remove('active'));

            if (stepNumber === 1) step1.classList.add('active');
            if (stepNumber === 2) step2.classList.add('active');
            if (stepNumber === 3) step3.classList.add('active');

            for (let i = 0; i < stepNumber; i++) stepDots[i].classList.add('active');
        }

        function validateStep1() {
            const name = document.getElementById('guestName').value.trim();
            const email = document.getElementById('guestEmail').value.trim();

            if (!name) { alert('Пожалуйста, введите ваше имя'); return false; }
            if (!email || !email.includes('@')) { alert('Введите корректный email'); return false; }

            guestData.name = name;
            guestData.email = email;
            return true;
        }

        function validateStep2() {
            if (!guestData.selectedBall) { alert('Пожалуйста, выберите бал!'); return false; }
            return true;
        }

        function updateInvitation() {
            const ball = ballsData[guestData.selectedBall];
            document.getElementById('finalGuestName').textContent = guestData.name;
            document.getElementById('finalBallTitle').textContent = ball.title;
            document.getElementById('finalBallDate').textContent = ball.date;
            document.getElementById('finalBallLocation').textContent = ball.location;
        }

        const nextToStep2 = document.getElementById('nextToStep2');
        const nextToStep3 = document.getElementById('nextToStep3');
        const backToStep1 = document.getElementById('backToStep1');
        const finishRegistration = document.getElementById('finishRegistration');

        if (nextToStep2) nextToStep2.addEventListener('click', () => validateStep1() && showStep(2));
        if (backToStep1) backToStep1.addEventListener('click', () => showStep(1));
        if (nextToStep3) nextToStep3.addEventListener('click', () => { if (validateStep2()) { updateInvitation(); showStep(3); } });
        if (finishRegistration) finishRegistration.addEventListener('click', () => { alert('Спасибо за регистрацию! До встречи на балу 💎'); modal.classList.remove('active'); showStep(1); });

        document.querySelectorAll('.ball-option').forEach(option => {
            option.addEventListener('click', () => {
                document.querySelectorAll('.ball-option').forEach(o => o.classList.remove('selected'));
                option.classList.add('selected');
                guestData.selectedBall = option.dataset.ball;
            });
        });

        if (closeModalBtn) closeModalBtn.addEventListener('click', () => { modal.classList.remove('active'); showStep(1); });
        window.addEventListener('click', e => { if (e.target === modal) { modal.classList.remove('active'); showStep(1); } });
    }

    if (openModalBtn && modal) {
        openModalBtn.addEventListener('click', () => { modal.classList.add('active'); showStep(1); });
    }













// Загружаем истории
async function loadStories() {
    const response = await fetch("../data/stories.json");
    return await response.json();
}

let stories = {};

// Элементы модального окна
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

// Закрытие
closeStoryModal.addEventListener("click", () => {
    storyModal.classList.remove("active");
});

window.addEventListener("click", e => {
    if (e.target === storyModal) storyModal.classList.remove("active");
});
