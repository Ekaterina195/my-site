// --- СЛАЙДЕР ---
const slider = document.querySelector('.slider');
const prevButton = document.querySelector('.prev-button');
const nextButton = document.querySelector('.next-button');
const slides = Array.from(slider.querySelectorAll('img'));
const slideCount = slides.length;
let slideIndex = 0;
let slideInterval; // Переменная для хранения таймера

// Функции переключения
function showPreviousSlide() {
    slideIndex = (slideIndex - 1 + slideCount) % slideCount;
    updateSlider();
}

function showNextSlide() {
    slideIndex = (slideIndex + 1) % slideCount;
    updateSlider();
}

function updateSlider() {
    slider.style.transform = `translateX(-${slideIndex * 100}%)`;
}

// --- АВТОМАТИЧЕСКОЕ ПЕРЕКЛЮЧЕНИЕ ---
function startAutoSlide() {
    // Переключаем каждые 3000 мс (3 секунды)
    slideInterval = setInterval(showNextSlide, 3000);
}

function stopAutoSlide() {
    clearInterval(slideInterval);
}

// Запускаем автопрокрутку при загрузке
startAutoSlide();

// Останавливаем автопрокрутку при наведении мыши (чтобы человек мог посмотреть фото)
slider.addEventListener('mouseenter', stopAutoSlide);
slider.addEventListener('mouseleave', startAutoSlide);

// Перезапускаем таймер при ручном переключении, чтобы не было "двойного" клика
prevButton.addEventListener('click', () => {
    stopAutoSlide();
    showPreviousSlide();
    startAutoSlide();
});

nextButton.addEventListener('click', () => {
    stopAutoSlide();
    showNextSlide();
    startAutoSlide();
});


// --- ДИНАМИЧЕСКИЙ РАСЧЕТ ЦЕНЫ ---
const serviceSelect = document.getElementById('service');
const priceValue = document.getElementById('priceValue');

if (serviceSelect) {
    serviceSelect.addEventListener('change', function() {
        const price = this.value;
        if (price) {
            priceValue.textContent = price;
        } else {
            priceValue.textContent = '0';
        }
    });
}

// --- УСТАНОВКА МИНИМАЛЬНОЙ ДАТЫ (СЕГОДНЯ) ---
const dateInput = document.getElementById('date');
if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.min = today;
}

// --- КАПЧА И ОТПРАВКА ФОРМЫ ---
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', function(event) {
        event.preventDefault(); 
        
        const captchaAnswer = document.getElementById('captcha').value;
        
        if (parseInt(captchaAnswer) === 16) {
            const name = document.getElementById('name').value;
            const date = document.getElementById('date').value;
            const time = document.getElementById('time').value;
            const serviceText = serviceSelect.options[serviceSelect.selectedIndex].text;
            const price = priceValue.textContent;

            alert(`Спасибо, ${name}!\n\nВаша заявка успешно отправлена.\nУслуга: ${serviceText.split('(')[0]}\nДата: ${date}\nВремя: ${time}\nСтоимость: ${price} ₽\n\nЯ свяжусь с вами для подтверждения.`);
            
            this.reset(); 
            priceValue.textContent = '0'; 
        } else {
            alert('Ошибка: Неверный ответ на пример. Вы точно не робот? Попробуйте еще раз.');
        }
    });
}

// --- ПОЛНОЭКРАННОЕ ИЗОБРАЖЕНИЕ ---
const fullscreenContainer = document.getElementById('fullscreen-container');
const fullscreenImage = document.getElementById('fullscreen-image');

function openFullscreenImage(imgElement) {
    fullscreenImage.src = imgElement.src;
    fullscreenContainer.classList.remove('hidden');
}

function closeFullscreenImage() {
    fullscreenContainer.classList.add('hidden');
    fullscreenImage.src = '';
}

// --- КНОПКА ВВЕРХ ---
const scrollToTopButton = document.getElementById('scrollToTopButton');

window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
        scrollToTopButton.style.display = 'block';
    } else {
        scrollToTopButton.style.display = 'none';
    }
});

scrollToTopButton.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});