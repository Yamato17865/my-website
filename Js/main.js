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
        
        // 1. Мобильное меню - самая простая реализация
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
            const menuBtn = document.querySelector('.mobile-menu-btn');
            const menu = document.querySelector('nav');
            
            if (!menuBtn || !menu) return;
            
            menuBtn.addEventListener('click', function(e) {
                e.stopPropagation();
                menu.classList.toggle('active');
                this.classList.toggle('active');
                
                // Меняем иконку
                const icon = this.querySelector('i');
                if (icon) {
                    if (menu.classList.contains('active')) {
                        icon.classList.remove('fa-bars');
                        icon.classList.add('fa-times');
                    } else {
                        icon.classList.remove('fa-times');
                        icon.classList.add('fa-bars');
                    }
                }
            });
            
            // Закрытие меню при клике на ссылку
            menu.querySelectorAll('a').forEach(link => {
                link.addEventListener('click', function() {
                    menu.classList.remove('active');
                    menuBtn.classList.remove('active');
                    const icon = menuBtn.querySelector('i');
                    if (icon) {
                        icon.classList.remove('fa-times');
                        icon.classList.add('fa-bars');
                    }
                });
            });
            
            // Закрытие меню при клике вне его
            document.addEventListener('click', function(e) {
                if (!menu.contains(e.target) && !menuBtn.contains(e.target)) {
                    menu.classList.remove('active');
                    menuBtn.classList.remove('active');
                    const icon = menuBtn.querySelector('i');
                    if (icon) {
                        icon.classList.remove('fa-times');
                        icon.classList.add('fa-bars');
                    }
                }
            });
            
            // Закрытие меню при изменении размера окна
            window.addEventListener('resize', function() {
                if (window.innerWidth > 768) {
                    menu.classList.remove('active');
                    menuBtn.classList.remove('active');
                    const icon = menuBtn.querySelector('i');
                    if (icon) {
                        icon.classList.remove('fa-times');
                        icon.classList.add('fa-bars');
                    }
                }
            });
            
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
                    }
                });
            });
        } catch (error) {
            console.warn('Ошибка в плавном скролле:', error);
        }
    }
    
    function initScrollAnimations() {
        try {
            const animatedElements = document.querySelectorAll('.program-card, .stat-item');
            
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
                    const isVisible = (
                        rect.top <= (window.innerHeight || document.documentElement.clientHeight) * 0.8 &&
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
                const isVisible = (
                    rect.top <= (window.innerHeight || document.documentElement.clientHeight) * 0.8 &&
                    rect.bottom >= 0
                );
                
                if (isVisible) {
                    animated = true;
                    
                    statNumbers.forEach((stat, index) => {
                        const target = parseInt(stat.getAttribute('data-count')) || 0;
                        let current = 0;
                        const increment = target / 60; // 60 кадров за 2 секунды
                        
                        setTimeout(() => {
                            const timer = setInterval(() => {
                                current += increment;
                                if (current >= target) {
                                    stat.textContent = target + '+';
                                    clearInterval(timer);
                                } else {
                                    stat.textContent = Math.floor(current);
                                }
                            }, 33); // ~30 FPS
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
            if (prefersReducedMotion) return;
            
            let rotation = 0;
            let animationId = null;
            let isAnimating = false;
            
            function rotateCube() {
                rotation += 0.3;
                if (rotation > 360) rotation = 0;
                cube.style.transform = `rotateX(15deg) rotateY(${rotation}deg)`;
            }
            
            function startAnimation() {
                if (isAnimating) return;
                isAnimating = true;
                
                function animate() {
                    rotateCube();
                    animationId = requestAnimationFrame(animate);
                }
                
                animationId = requestAnimationFrame(animate);
            }
            
            function stopAnimation() {
                if (animationId) {
                    cancelAnimationFrame(animationId);
                    animationId = null;
                }
                isAnimating = false;
            }
            
            // Запускаем анимацию
            startAnimation();
            
            // Останавливаем когда страница не видна
            document.addEventListener('visibilitychange', function() {
                if (document.hidden) {
                    stopAnimation();
                } else {
                    startAnimation();
                }
            });
            
            // Пауза при наведении
            cube.addEventListener('mouseenter', stopAnimation);
            cube.addEventListener('mouseleave', startAnimation);
            
            // Пауза на мобильных при касании
            cube.addEventListener('touchstart', stopAnimation);
            cube.addEventListener('touchend', startAnimation);
            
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
                        this.src = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100"><rect width="100" height="100" fill="%232c5aa0"/><text x="50" y="50" font-family="Arial" font-size="24" fill="white" text-anchor="middle" dy=".3em">IT</text></svg>';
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
    
})();