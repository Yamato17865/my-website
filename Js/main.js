// main.js - полностью переписанный, чистый и рабочий
(function() {
    'use strict';
    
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
        
        // 1. Мобильное меню - с оверлеем и улучшенной логикой
        initMobileMenu();
        
        // 2. Плавный скролл для якорных ссылок
        initSmoothScroll();
        
        // 3. Простая анимация карточек при скролле
        initScrollAnimations();
        
        // 4. Анимация статистики (если есть)
        initStatsAnimation();
        
        // 5. Простая анимация 3D куба (без сложностей)
        initCubeAnimation();
        
        // 6. Исправление проблем с изображениями
        fixImages();
    });
    
    function initMobileMenu() {
        try {
            const menuBtn = document.getElementById('mobileMenuBtn');
            const menu = document.getElementById('mainNav');
            
            if (!menuBtn || !menu) {
                console.log('Элементы меню не найдены');
                return;
            }
            
            // Создаем оверлей для меню, если его нет
            let overlay = document.querySelector('.nav-overlay');
            if (!overlay) {
                overlay = document.createElement('div');
                overlay.className = 'nav-overlay';
                document.body.appendChild(overlay);
            }
            
            // Функция открытия/закрытия меню
            function toggleMobileMenu() {
                menu.classList.toggle('active');
                menuBtn.classList.toggle('active');
                overlay.classList.toggle('active');
                
                // Блокировка скролла при открытом меню
                if (menu.classList.contains('active')) {
                    document.body.style.overflow = 'hidden';
                    document.body.style.height = '100vh';
                } else {
                    document.body.style.overflow = '';
                    document.body.style.height = '';
                }
                
                // Меняем иконку
                const icon = menuBtn.querySelector('i');
                if (icon) {
                    if (menu.classList.contains('active')) {
                        icon.classList.remove('fa-bars');
                        icon.classList.add('fa-times');
                    } else {
                        icon.classList.remove('fa-times');
                        icon.classList.add('fa-bars');
                    }
                }
            }
            
            // Открытие/закрытие меню по клику на кнопку
            menuBtn.addEventListener('click', function(e) {
                e.stopPropagation();
                e.preventDefault();
                toggleMobileMenu();
            });
            
            // Закрытие меню при клике на оверлей
            overlay.addEventListener('click', function() {
                if (menu.classList.contains('active')) {
                    toggleMobileMenu();
                }
            });
            
            // Закрытие меню при клике на ссылку
            menu.querySelectorAll('a').forEach(link => {
                link.addEventListener('click', function(e) {
                    // Даем ссылке выполниться, но закрываем меню
                    setTimeout(() => {
                        if (menu.classList.contains('active')) {
                            toggleMobileMenu();
                        }
                    }, 300);
                });
            });
            
            // Закрытие меню при изменении размера окна
            window.addEventListener('resize', function() {
                if (window.innerWidth > 768 && menu.classList.contains('active')) {
                    toggleMobileMenu();
                }
            });
            
            // Закрытие меню при нажатии ESC
            document.addEventListener('keydown', function(e) {
                if (e.key === 'Escape' && menu.classList.contains('active')) {
                    toggleMobileMenu();
                }
            });
            
            console.log('Мобильное меню инициализировано');
            
        } catch (error) {
            console.warn('Ошибка в мобильном меню:', error);
        }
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
                        
                        // Закрываем мобильное меню если оно открыто
                        const menu = document.getElementById('mainNav');
                        if (menu && menu.classList.contains('active')) {
                            menu.classList.remove('active');
                            document.querySelector('.mobile-menu-btn').classList.remove('active');
                            document.querySelector('.nav-overlay').classList.remove('active');
                            const icon = document.querySelector('.mobile-menu-btn i');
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
    
    // Добавляем дополнительный CSS для куба
    const cubeStyle = document.createElement('style');
    cubeStyle.textContent = `
        .cube-animated {
            animation: rotateCube 20s infinite linear;
        }
        
        @keyframes rotateCube {
            0% { transform: rotateX(15deg) rotateY(0deg); }
            100% { transform: rotateX(15deg) rotateY(360deg); }
        }
        
        /* Мобильная оптимизация */
        @media (max-width: 768px) {
            .cube-animated {
                animation: rotateCube 30s infinite linear;
                transform: scale(0.7);
            }
        }
        
        @media (max-width: 480px) {
            .cube-animated {
                animation: rotateCube 40s infinite linear;
                transform: scale(0.6);
            }
        }
    `;
    document.head.appendChild(cubeStyle);
    
    // Полифилы для старых браузеров
    if (!window.requestAnimationFrame) {
        window.requestAnimationFrame = window.webkitRequestAnimationFrame || 
                                      window.mozRequestAnimationFrame || 
                                      function(callback) {
                                          return window.setTimeout(callback, 1000 / 60);
                                      };
    }
    
    if (!window.cancelAnimationFrame) {
        window.cancelAnimationFrame = window.webkitCancelAnimationFrame ||
                                      window.mozCancelAnimationFrame ||
                                      function(id) {
                                          clearTimeout(id);
                                      };
    }
    
    // Добавляем поддержку для старых IE
    if (!Element.prototype.matches) {
        Element.prototype.matches = 
            Element.prototype.msMatchesSelector || 
            Element.prototype.webkitMatchesSelector;
    }
    
    if (!Element.prototype.closest) {
        Element.prototype.closest = function(s) {
            var el = this;
            do {
                if (el.matches(s)) return el;
                el = el.parentElement || el.parentNode;
            } while (el !== null && el.nodeType === 1);
            return null;
        };
    }
    
})();