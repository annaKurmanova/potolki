document.addEventListener('DOMContentLoaded', () => {

    // --- 1. Анимация при скролле ---
    const fadeElements = document.querySelectorAll('.fade-in');
    const observerOptions = { threshold: 0.1, rootMargin: '0px 0px -50px 0px' };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    fadeElements.forEach(el => observer.observe(el));


    // --- 2. Кнопка "Наверх" ---
    const scrollTopBtn = document.getElementById('scroll-top');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            scrollTopBtn.classList.add('visible');
        } else {
            scrollTopBtn.classList.remove('visible');
        }
    });
    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });


    // --- 3. Бургер меню (адаптив) ---
    const burger = document.getElementById('burger');
    const mainNav = document.getElementById('main-nav');
    const navLinks = document.querySelectorAll('.header__nav-link, .header__nav-cta');

    if (burger) {
        burger.addEventListener('click', () => {
            burger.classList.toggle('active');
            mainNav.classList.toggle('active');
        });
    }

    // Закрываем меню при клике на любую ссылку
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth <= 768) {
                burger.classList.remove('active');
                mainNav.classList.remove('active');
            }
        });
    });


    // --- 4. Плавный скролл ---
    document.querySelectorAll('.js-scroll-to').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const targetId = e.currentTarget.getAttribute('data-target');
            const target = document.querySelector(targetId);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });

                // Если открыто меню - закрываем
                if (window.innerWidth <= 768 && mainNav.classList.contains('active')) {
                    burger.classList.remove('active');
                    mainNav.classList.remove('active');
                }
            }
        });
    });


    // --- 5. Калькулятор ---
    const calcArea = document.getElementById('calc-area');
    const calcType = document.getElementById('calc-type');
    const calcCorners = document.getElementById('calc-corners');
    const calcLights = document.getElementById('calc-lights');
    const calcTotal = document.getElementById('calc-total');

    function calculatePrice() {
        const area = parseFloat(calcArea.value) || 0;
        const pricePerM2 = parseFloat(calcType.value) || 0;
        const corners = parseInt(calcCorners.value) || 0;
        const lights = parseInt(calcLights.value) || 0;

        const basePrice = area * pricePerM2;
        const cornersPrice = corners * 500;
        const lightsPrice = lights * 300;
        const total = basePrice + cornersPrice + lightsPrice;

        calcTotal.textContent = total.toLocaleString('ru-RU') + ' ₽';
    }

    [calcArea, calcType, calcCorners, calcLights].forEach(el => {
        el.addEventListener('input', calculatePrice);
        el.addEventListener('change', calculatePrice);
    });

    calculatePrice();


    // --- 6. Передача данных из калькулятора в форму ---
    document.querySelector('.js-calc-cta').addEventListener('click', () => {
        const typeText = calcType.options[calcType.selectedIndex].text.split(' (')[0];

        const formType = document.getElementById('form-type');
        for (let i = 0; i < formType.options.length; i++) {
            if (formType.options[i].value === typeText) {
                formType.selectedIndex = i;
                break;
            }
        }

        document.getElementById('hero-form').scrollIntoView({ behavior: 'smooth' });
    });


    // --- 7. Передача типа из карточек в форму ---
    document.querySelectorAll('.js-cta').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const type = e.currentTarget.getAttribute('data-type');
            const formType = document.getElementById('form-type');

            for (let i = 0; i < formType.options.length; i++) {
                if (formType.options[i].value === type) {
                    formType.selectedIndex = i;
                    break;
                }
            }

            document.getElementById('hero-form').scrollIntoView({ behavior: 'smooth' });
        });
    });


    // --- 8. Маска телефона ---
    const phoneInput = document.getElementById('form-phone');
    phoneInput.addEventListener('input', (e) => {
        let x = e.target.value.replace(/\D/g, '').match(/(\d{0,1})(\d{0,3})(\d{0,3})(\d{0,2})(\d{0,2})/);
        e.target.value = !x[2] ? x[1] : '+7 (' + x[2] + ') ' + (x[3] ? x[3] + '-' : '') + (x[4] ? x[4] + '-' : '') + (x[5] ? x[5] : '');
    });


    // --- 9. Отправка формы ---
    const leadForm = document.getElementById('lead-form');
    const formSuccess = document.getElementById('form-success');

    leadForm.addEventListener('submit', (e) => {
        e.preventDefault();
        console.log('Форма отправлена!');
        leadForm.reset();
        formSuccess.style.display = 'block';
        setTimeout(() => {
            formSuccess.style.display = 'none';
        }, 5000);
    });

});