// main.js - полностью обновленный
(function() {
    'use strict';
    
    // Переменные для меню
    let menuBtn = null;
    let menu = null;
    let overlay = null;
    
    // Функция для проверки готовности DOM
    function domReady(callback) {
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', callback);
        } else {
            callback();
        }
    }
    
    domReady(function() {
        console.log('IT-Cube: DOM загружен');
        
        // Принудительно показываем кнопку меню для тестирования
        forceShowMenuButton();
        
        // 1. Инициализация мобильного меню (самое важное!)
        initMobileMenu();
        
        // 2. Остальные функции
        initSmoothScroll();
        initScrollAnimations();
        initStatsAnimation();
        initCubeAnimation();
        fixImages();
        
        // 3. Проверяем, что меню работает
        testMenuFunctionality();
    });
    
    // Функция для принудительного показа кнопки меню
    function forceShowMenuButton() {
        const btn = document.getElementById('mobileMenuBtn');
        if (btn) {
            btn.style.display = 'flex';
            btn.style.backgroundColor = '#3498db';
            btn.style.color = 'white';
            btn.style.borderRadius = '8px';
            btn.style.width = '44px';
            btn.style.height = '44px';
            btn.style.alignItems = 'center';
            btn.style.justifyContent = 'center';
            btn.style.fontSize = '1.5rem';
            btn.style.cursor = 'pointer';
            btn.style.border = '2px solid #2980b9';
            btn.style.zIndex = '1002';
            console.log('Кнопка меню принудительно показана с синим фоном');
        }
    }
    
    function initMobileMenu() {
        try {
            console.log('=== ИНИЦИАЛИЗАЦИЯ МОБИЛЬНОГО МЕНЮ ===');
            
            // Получаем элементы
            menuBtn = document.getElementById('mobileMenuBtn');
            menu = document.getElementById('mainNav');
            
            console.log('Кнопка найдена:', !!menuBtn);
            console.log('Меню найдено:', !!menu);
            console.log('ID кнопки:', menuBtn ? menuBtn.id : 'не найдено');
            console.log('ID меню:', menu ? menu.id : 'не найдено');
            
            if (!menuBtn || !menu) {
                console.error('❌ Элементы меню не найдены!');
                createFallbackMenu();
                return;
            }
            
            // Создаем оверлей если его нет
            overlay = document.querySelector('.nav-overlay');
            if (!overlay) {
                overlay = document.createElement('div');
                overlay.className = 'nav-overlay';
                document.body.appendChild(overlay);
                console.log('✅ Создан оверлей меню');
            }
            
            // Убедимся, что меню скрыто на мобильных по умолчанию
            if (window.innerWidth <= 768) {
                menu.style.right = '-100%';
                menu.style.display = 'block';
            }
            
            // Функция открытия меню
            function openMenu() {
                console.log('🟢 Открытие меню');
                menu.classList.add('active');
                menuBtn.classList.add('active');
                overlay.classList.add('active');
                menu.style.right = '0';
                
                // Меняем иконку
                const icon = menuBtn.querySelector('i');
                if (icon) {
                    icon.classList.remove('fa-bars');
                    icon.classList.add('fa-times');
                }
                
                // Блокировка скролла
                document.body.style.overflow = 'hidden';
                document.body.style.height = '100vh';
            }
            
            // Функция закрытия меню
            function closeMenu() {
                console.log('🔴 Закрытие меню');
                menu.classList.remove('active');
                menuBtn.classList.remove('active');
                overlay.classList.remove('active');
                menu.style.right = '-100%';
                
                // Меняем иконку
                const icon = menuBtn.querySelector('i');
                if (icon) {
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
                
                // Разблокировка скролла
                document.body.style.overflow = '';
                document.body.style.height = '';
            }
            
            // Функция переключения меню
            function toggleMenu() {
                if (menu.classList.contains('active')) {
                    closeMenu();
                } else {
                    openMenu();
                }
            }
            
            // 1. Клик по кнопке меню
            menuBtn.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation();
                console.log('🎯 Клик по кнопке меню');
                toggleMenu();
            });
            
            // 2. Клик по оверлею
            overlay.addEventListener('click', function() {
                console.log('🎯 Клик по оверлею');
                closeMenu();
            });
            
            // 3. Клик по ссылкам в меню
            menu.querySelectorAll('a').forEach(link => {
                link.addEventListener('click', function() {
                    console.log('🎯 Клик по ссылке:', this.textContent);
                    setTimeout(closeMenu, 100);
                });
            });
            
            // 4. Закрытие по ESC
            document.addEventListener('keydown', function(e) {
                if (e.key === 'Escape' && menu.classList.contains('active')) {
                    console.log('🎯 Закрытие по ESC');
                    closeMenu();
                }
            });
            
            // 5. Автоматическое закрытие при ресайзе
            window.addEventListener('resize', function() {
                if (window.innerWidth > 768 && menu.classList.contains('active')) {
                    console.log('🔄 Автоматическое закрытие при ресайзе');
                    closeMenu();
                }
                
                // Скрываем/показываем кнопку в зависимости от размера
                if (window.innerWidth <= 768) {
                    menuBtn.style.display = 'flex';
                    menu.style.display = 'block';
                } else {
                    menuBtn.style.display = 'none';
                    menu.style.display = 'flex';
                    menu.style.right = '';
                }
            });
            
            console.log('✅ Мобильное меню успешно инициализировано');
            
        } catch (error) {
            console.error('❌ Критическая ошибка в мобильном меню:', error);
            createFallbackMenu();
        }
    }
    
    // Создаем резервное меню если основное не работает
    function createFallbackMenu() {
        console.log('Создание резервного меню...');
        
        // Создаем простую кнопку меню
        const fallbackBtn = document.createElement('button');
        fallbackBtn.innerHTML = '<i class="fas fa-bars"></i>';
        fallbackBtn.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #3498db;
            color: white;
            border: none;
            border-radius: 8px;
            width: 50px;
            height: 50px;
            font-size: 1.5rem;
            cursor: pointer;
            z-index: 9999;
            display: flex;
            align-items: center;
            justify-content: center;
        `;
        
        // Создаем простое меню
        const fallbackMenu = document.createElement('div');
        fallbackMenu.innerHTML = `
            <div style="
                position: fixed;
                top: 0;
                right: -300px;
                width: 250px;
                height: 100vh;
                background: white;
                box-shadow: -5px 0 15px rgba(0,0,0,0.1);
                padding: 80px 20px;
                z-index: 9998;
                transition: right 0.3s;
                overflow-y: auto;
            ">
                <a href="index.html" style="display: block; padding: 12px 0; color: #333; text-decoration: none; border-bottom: 1px solid #eee;">Главная</a>
                <a href="about.html" style="display: block; padding: 12px 0; color: #333; text-decoration: none; border-bottom: 1px solid #eee;">О Центре</a>
                <a href="admission.html" style="display: block; padding: 12px 0; color: #333; text-decoration: none; border-bottom: 1px solid #eee;">Приём 2025-2026</a>
                <a href="programs.html" style="display: block; padding: 12px 0; color: #333; text-decoration: none; border-bottom: 1px solid #eee;">Программы</a>
                <a href="contacts.html" style="display: block; padding: 12px 0; color: #333; text-decoration: none; border-bottom: 1px solid #eee;">Контакты</a>
            </div>
        `;
        
        document.body.appendChild(fallbackBtn);
        document.body.appendChild(fallbackMenu);
        
        // Простая логика меню
        const menu = fallbackMenu.firstElementChild;
        fallbackBtn.addEventListener('click', function() {
            if (menu.style.right === '0px') {
                menu.style.right = '-300px';
                fallbackBtn.innerHTML = '<i class="fas fa-bars"></i>';
            } else {
                menu.style.right = '0px';
                fallbackBtn.innerHTML = '<i class="fas fa-times"></i>';
            }
        });
        
        console.log('✅ Резервное меню создано');
    }
    
    function testMenuFunctionality() {
        console.log('=== ТЕСТ МЕНЮ ===');
        console.log('Ширина окна:', window.innerWidth);
        console.log('Кнопка видима:', menuBtn ? window.getComputedStyle(menuBtn).display : 'нет');
        console.log('Меню видимо:', menu ? window.getComputedStyle(menu).display : 'нет');
    }
    
    function initSmoothScroll() {
        try {
            document.querySelectorAll('a[href^="#"]').forEach(anchor => {
                anchor.addEventListener('click', function(e) {
                    const href = this.getAttribute('href');
                    
                    // Пропускаем пустые ссылки
                    if (href === '#' || href === '') return;
                    
                    // Исключаем ссылки на другие страницы
                    if (href.includes('.html')) return;
                    
                    e.preventDefault();
                    
                    const target = document.querySelector(href);
                    if (target) {
                        const header = document.querySelector('header');
                        const headerHeight = header ? header.offsetHeight : 0;
                        const targetPosition = target.getBoundingClientRect().top + window.pageYOffset;
                        
                        window.scrollTo({
                            top: targetPosition - headerHeight,
                            behavior: 'smooth'
                        });
                        
                        // Закрываем меню если открыто
                        if (menu && menu.classList.contains('active')) {
                            menu.classList.remove('active');
                            menuBtn.classList.remove('active');
                            overlay.classList.remove('active');
                            const icon = menuBtn.querySelector('i');
                            if (icon) {
                                icon.classList.remove('fa-times');
                                icon.classList.add('fa-bars');
                            }
                        }
                    }
                });
            });
        } catch (error) {
            console.warn('Ошибка в плавном скролле:', error);
        }
    }
    
    function initScrollAnimations() {
        try {
            const animatedElements = document.querySelectorAll('.program-card, .stat-item, .advantage-card');
            
            if (animatedElements.length === 0) return;
            
            // Начальное состояние
            animatedElements.forEach(el => {
                el.style.opacity = '0';
                el.style.transform = 'translateY(20px)';
                el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            });
            
            function checkVisibility() {
                animatedElements.forEach(el => {
                    const rect = el.getBoundingClientRect();
                    const windowHeight = window.innerHeight || document.documentElement.clientHeight;
                    
                    // Элемент виден, когда его верхняя часть на 80% выше низа окна
                    const isVisible = (
                        rect.top <= windowHeight * 0.8 &&
                        rect.bottom >= 0
                    );
                    
                    if (isVisible) {
                        el.style.opacity = '1';
                        el.style.transform = 'translateY(0)';
                    }
                });
            }
            
            // Проверяем сразу и при скролле
            checkVisibility();
            window.addEventListener('scroll', checkVisibility);
            window.addEventListener('resize', checkVisibility);
            
        } catch (error) {
            console.warn('Ошибка в анимациях:', error);
        }
    }
    
    function initStatsAnimation() {
        try {
            const statNumbers = document.querySelectorAll('.stat-number[data-count]');
            if (statNumbers.length === 0) return;
            
            let animated = false;
            
            function animateStats() {
                if (animated) return;
                
                const statsSection = document.querySelector('.stats-section');
                if (!statsSection) return;
                
                const rect = statsSection.getBoundingClientRect();
                const windowHeight = window.innerHeight || document.documentElement.clientHeight;
                const isVisible = (
                    rect.top <= windowHeight * 0.8 &&
                    rect.bottom >= 0
                );
                
                if (isVisible) {
                    animated = true;
                    
                    statNumbers.forEach((stat, index) => {
                        const target = parseInt(stat.getAttribute('data-count')) || 0;
                        let current = 0;
                        const duration = 2000; // 2 секунды
                        const increment = target / (duration / 16); // 60 FPS
                        
                        setTimeout(() => {
                            const timer = setInterval(() => {
                                current += increment;
                                if (current >= target) {
                                    stat.textContent = target;
                                    clearInterval(timer);
                                } else {
                                    stat.textContent = Math.floor(current);
                                }
                            }, 16);
                        }, index * 200); // Задержка между цифрами
                    });
                }
            }
            
            // Запускаем проверку
            animateStats();
            window.addEventListener('scroll', animateStats);
            
        } catch (error) {
            console.warn('Ошибка в анимации статистики:', error);
        }
    }
    
    function initCubeAnimation() {
        try {
            const cube = document.querySelector('.tech-cube');
            if (!cube) return;
            
            // Проверяем, разрешены ли анимации
            const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            if (prefersReducedMotion) {
                cube.style.animation = 'none';
                return;
            }
            
            // Автоматическая анимация через CSS
            // Добавляем класс для контроля анимации
            cube.classList.add('cube-animated');
            
            // Контроль анимации при взаимодействии
            let isPaused = false;
            
            function pauseAnimation() {
                if (!isPaused) {
                    cube.style.animationPlayState = 'paused';
                    isPaused = true;
                }
            }
            
            function resumeAnimation() {
                if (isPaused) {
                    cube.style.animationPlayState = 'running';
                    isPaused = false;
                }
            }
            
            // Пауза при наведении
            cube.addEventListener('mouseenter', pauseAnimation);
            cube.addEventListener('mouseleave', resumeAnimation);
            
            // Пауза на мобильных при касании
            cube.addEventListener('touchstart', pauseAnimation);
            cube.addEventListener('touchend', resumeAnimation);
            
            // Останавливаем когда страница не видна
            document.addEventListener('visibilitychange', function() {
                if (document.hidden) {
                    pauseAnimation();
                } else {
                    resumeAnimation();
                }
            });
            
        } catch (error) {
            console.warn('Ошибка в анимации куба:', error);
        }
    }
    
    function fixImages() {
        try {
            // Исправляем сломанные изображения
            document.querySelectorAll('img').forEach(img => {
                img.addEventListener('error', function() {
                    console.warn('Не удалось загрузить изображение:', this.src);
                    this.style.opacity = '0.5';
                    
                    // Пробуем загрузить fallback
                    if (this.src.includes('logo')) {
                        this.src = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100"><rect width="100" height="100" fill="%232c5aa0"/><text x="50" y="50" font-family="Arial" font-size="24" fill="white" text-anchor="middle" dy=".3em">IT</text><text x="50" y="70" font-family="Arial" font-size="14" fill="%233fb5e4" text-anchor="middle">Cube</text></svg>';
                    }
                });
                
                // Lazy loading если не поддерживается нативно
                if ('loading' in HTMLImageElement.prototype) {
                    img.loading = 'lazy';
                }
            });
            
        } catch (error) {
            console.warn('Ошибка при обработке изображений:', error);
        }
    }
    
    // Добавляем CSS анимацию для куба
    const cubeStyle = document.createElement('style');
    cubeStyle.textContent = `
        .cube-animated {
            animation: rotateCube 20s infinite linear;
        }
        
        @keyframes rotateCube {
            0% { transform: rotateX(15deg) rotateY(0deg); }
            100% { transform: rotateX(15deg) rotateY(360deg); }
        }
    `;
    document.head.appendChild(cubeStyle);
    
})();