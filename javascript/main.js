 // Навигация между страницами
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function(e) {
        const href = this.getAttribute('href');

        // Если ссылка ведет на другой HTML-файл, просто перейдем
        if (href.endsWith('.html')) {
            return; // стандартное поведение браузера
        }

        e.preventDefault();

        // Скрываем все секции и убираем активный класс
        document.querySelectorAll('.nav-link').forEach(item => item.classList.remove('active'));
        document.querySelectorAll('.page').forEach(page => page.classList.remove('active'));

        // Показываем нужную секцию
        this.classList.add('active');
        const targetId = href;
        document.querySelector(targetId).classList.add('active');

        window.scrollTo(0, 0);
    });
});




        // Facts Carousel
const carouselTrack = document.querySelector('.carousel-track');
const slides = document.querySelectorAll('.carousel-slide');
const dots = document.querySelectorAll('.dot');
const prevButton = document.querySelector('.carousel-prev');
const nextButton = document.querySelector('.carousel-next');
let currentIndex = 0;

function updateCarousel() {
    carouselTrack.style.transform = `translateX(-${currentIndex * 100}%)`;
    
    slides.forEach((slide, index) => {
        slide.classList.toggle('active', index === currentIndex);
    });
    
    dots.forEach((dot, index) => {
        dot.classList.toggle('active', index === currentIndex);
    });
}

prevButton.addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + slides.length) % slides.length;
    updateCarousel();
});

nextButton.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % slides.length;
    updateCarousel();
});

dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        currentIndex = index;
        updateCarousel();
    });
});

// Автопрокрутка (опционально)
let autoPlay = setInterval(() => {
    currentIndex = (currentIndex + 1) % slides.length;
    updateCarousel();
}, 5000);

// Остановка автопрокрутки при наведении
const carousel = document.querySelector('.facts-carousel');
carousel.addEventListener('mouseenter', () => {
    clearInterval(autoPlay);
});

carousel.addEventListener('mouseleave', () => {
    autoPlay = setInterval(() => {
        currentIndex = (currentIndex + 1) % slides.length;
        updateCarousel();
    }, 5000);
});


