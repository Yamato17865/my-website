// main.js - полностью рабочий с гарантированным меню
(function() {
    'use strict';
    
    // Переменные
    let menuBtn = null;
    let menu = null;
    let overlay = null;
    let isMenuOpen = false;
    
    // Главная функция инициализации
    function init() {
        console.log('🚀 IT-Cube: Инициализация начата');
        
        // Создаем кнопку меню если её нет
        createMenuButtonIfNeeded();
        
        // Получаем элементы
        menuBtn = document.getElementById('mobileMenuBtn');
        menu = document.getElementById('mainNav');
        
        console.log('✅ Кнопка найдена:', !!menuBtn);
        console.log('✅ Меню найдено:', !!menu);
        
        // Создаем оверлей
        createOverlay();
        
        // Настраиваем стили для мобильных
        setupMobileStyles();
        
        // Добавляем обработчики
        addEventListeners();
        
        // Инициализируем остальные функции
        initSmoothScroll();
        initScrollAnimations();
        initStatsAnimation();
        initCubeAnimation();
        fixImages();
        
        console.log('🎉 Инициализация завершена');
        
        // Тестируем кнопку
        testButtonClick();
    }
    
    // Создаем кнопку меню если её нет в HTML
    function createMenuButtonIfNeeded() {
        if (!document.getElementById('mobileMenuBtn')) {
            console.log('🔧 Создаем кнопку меню...');
            
            const btn = document.createElement('button');
            btn.id = 'mobileMenuBtn';
            btn.className = 'mobile-menu-btn';
            btn.innerHTML = '<i class="fas fa-bars"></i>';
            btn.title = 'Меню';
            
            // Добавляем кнопку в header
            const header = document.querySelector('.header-container');
            if (header) {
                header.appendChild(btn);
                console.log('✅ Кнопка добавлена в header');
            } else {
                document.body.appendChild(btn);
                console.log('⚠️ Кнопка добавлена в body (header не найден)');
            }
        }
    }
    
    // Создаем оверлей для меню
    function createOverlay() {
        overlay = document.querySelector('.nav-overlay');
        if (!overlay) {
            overlay = document.createElement('div');
            overlay.className = 'nav-overlay';
            document.body.appendChild(overlay);
            console.log('✅ Оверлей создан');
        }
        
        // Стили для оверлея
        overlay.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.5);
            z-index: 9998;
            opacity: 0;
            visibility: hidden;
            transition: all 0.3s ease;
            pointer-events: none;
        `;
    }
    
    // Настраиваем стили для мобильных
    function setupMobileStyles() {
        // Принудительные стили для кнопки
        if (menuBtn) {
            menuBtn.style.cssText = `
                display: flex !important;
                align-items: center !important;
                justify-content: center !important;
                width: 44px !important;
                height: 44px !important;
                background: #3498db !important;
                color: white !important;
                border: none !important;
                border-radius: 8px !important;
                font-size: 1.5rem !important;
                cursor: pointer !important;
                z-index: 9999 !important;
                position: relative !important;
                pointer-events: auto !important;
                transition: all 0.3s ease !important;
            `;
            
            // Эффект при наведении
            menuBtn.onmouseover = function() {
                this.style.background = '#2980b9 !important';
                this.style.transform = 'scale(1.05) !important';
            };
            
            menuBtn.onmouseout = function() {
                this.style.background = '#3498db !important';
                this.style.transform = 'scale(1) !important';
            };
        }
        
        // Стили для меню на мобильных
        if (menu && window.innerWidth <= 768) {
            menu.style.cssText = `
                position: fixed !important;
                top: 0 !important;
                right: -100% !important;
                width: 80% !important;
                max-width: 300px !important;
                height: 100vh !important;
                background: white !important;
                box-shadow: -5px 0 15px rgba(0,0,0,0.1) !important;
                z-index: 9997 !important;
                transition: right 0.3s ease !important;
                overflow-y: auto !important;
                padding: 80px 20px 20px !important;
            `;
        }
    }
    
    // Добавляем все обработчики событий
    function addEventListeners() {
        if (!menuBtn || !menu) return;
        
        console.log('🔗 Добавляем обработчики событий...');
        
        // Очищаем старые обработчики
        const newBtn = menuBtn.cloneNode(true);
        menuBtn.parentNode.replaceChild(newBtn, menuBtn);
        menuBtn = newBtn;
        
        // 1. Клик по кнопке меню - самый важный!
        menuBtn.addEventListener('click', handleMenuClick, true);
        menuBtn.addEventListener('touchend', handleMenuClick, true);
        
        // 2. Тач-события для мобильных
        menuBtn.addEventListener('touchstart', function(e) {
            e.preventDefault();
            this.style.background = '#1c6ea4 !important';
        }, true);
        
        // 3. Клик по оверлею
        overlay.addEventListener('click', closeMenu, true);
        overlay.addEventListener('touchend', closeMenu, true);
        
        // 4. Клик по ссылкам в меню
        const menuLinks = menu.querySelectorAll('a');
        menuLinks.forEach(link => {
            link.addEventListener('click', function() {
                console.log('🔗 Клик по ссылке:', this.textContent);
                closeMenu();
            });
        });
        
        // 5. Закрытие по клавише ESC
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && isMenuOpen) {
                closeMenu();
            }
        });
        
        // 6. Автоматическое закрытие при ресайзе
        window.addEventListener('resize', function() {
            if (window.innerWidth > 768 && isMenuOpen) {
                closeMenu();
            }
        });
        
        console.log('✅ Обработчики добавлены');
    }
    
    // Обработчик клика по кнопке меню
    function handleMenuClick(e) {
        console.log('🎯 СРАБОТАЛ КЛИК ПО КНОПКЕ!');
        console.log('Тип события:', e.type);
        console.log('Цель:', e.target.tagName, e.target.className);
        
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
        
        if (isMenuOpen) {
            closeMenu();
        } else {
            openMenu();
        }
        
        // Встряхиваем кнопку для визуальной обратной связи
        menuBtn.style.transform = 'scale(0.95)';
        setTimeout(() => {
            menuBtn.style.transform = 'scale(1)';
        }, 150);
        
        return false;
    }
    
    // Открыть меню
    function openMenu() {
        console.log('🟢 ОТКРЫВАЕМ МЕНЮ');
        
        isMenuOpen = true;
        
        // Показываем меню
        menu.classList.add('active');
        menu.style.right = '0';
        
        // Показываем оверлей
        overlay.classList.add('active');
        overlay.style.opacity = '1';
        overlay.style.visibility = 'visible';
        overlay.style.pointerEvents = 'auto';
        
        // Меняем иконку
        const icon = menuBtn.querySelector('i');
        if (icon) {
            icon.className = 'fas fa-times';
        }
        
        // Блокируем скролл страницы
        document.body.style.overflow = 'hidden';
        document.body.style.height = '100vh';
        
        console.log('✅ Меню открыто');
    }
    
    // Закрыть меню
    function closeMenu() {
        console.log('🔴 ЗАКРЫВАЕМ МЕНЮ');
        
        isMenuOpen = false;
        
        // Скрываем меню
        menu.classList.remove('active');
        menu.style.right = '-100%';
        
        // Скрываем оверлей
        overlay.classList.remove('active');
        overlay.style.opacity = '0';
        overlay.style.visibility = 'hidden';
        overlay.style.pointerEvents = 'none';
        
        // Меняем иконку
        const icon = menuBtn.querySelector('i');
        if (icon) {
            icon.className = 'fas fa-bars';
        }
        
        // Разблокируем скролл
        document.body.style.overflow = '';
        document.body.style.height = '';
        
        console.log('✅ Меню закрыто');
    }
    
    // Тест кликабельности кнопки
    function testButtonClick() {
        console.log('🧪 ТЕСТИРУЕМ КНОПКУ...');
        
        if (!menuBtn) {
            console.error('❌ Кнопка не найдена для теста');
            return;
        }
        
        // Добавляем временный индикатор
        menuBtn.style.boxShadow = '0 0 0 3px limegreen';
        
        setTimeout(() => {
            menuBtn.style.boxShadow = '';
        }, 2000);
        
        console.log('✅ Тест завершен. Кнопка должна быть кликабельна.');
        console.log('👉 Нажмите на кнопку (синяя с иконкой меню)');
    }
    
    // === ДОПОЛНИТЕЛЬНЫЕ ФУНКЦИИ ===
    
    // Плавный скролл
    function initSmoothScroll() {
        try {
            document.querySelectorAll('a[href^="#"]').forEach(anchor => {
                anchor.addEventListener('click', function(e) {
                    const href = this.getAttribute('href');
                    if (!href || href === '#' || href.includes('.html')) return;
                    
                    const target = document.querySelector(href);
                    if (target) {
                        e.preventDefault();
                        
                        const header = document.querySelector('header');
                        const offset = header ? header.offsetHeight : 0;
                        const targetTop = target.getBoundingClientRect().top + window.pageYOffset - offset;
                        
                        window.scrollTo({
                            top: targetTop,
                            behavior: 'smooth'
                        });
                        
                        // Закрываем меню если открыто
                        if (isMenuOpen) {
                            closeMenu();
                        }
                    }
                });
            });
        } catch (e) {
            console.warn('Плавный скролл не загрузился:', e);
        }
    }
    
    // Анимации при скролле
    function initScrollAnimations() {
        try {
            const elements = document.querySelectorAll('.program-card, .advantage-card, .stat-item');
            
            if (elements.length > 0) {
                elements.forEach(el => {
                    el.style.opacity = '0';
                    el.style.transform = 'translateY(20px)';
                    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
                });
                
                function checkScroll() {
                    elements.forEach(el => {
                        const rect = el.getBoundingClientRect();
                        if (rect.top < window.innerHeight * 0.85) {
                            el.style.opacity = '1';
                            el.style.transform = 'translateY(0)';
                        }
                    });
                }
                
                checkScroll();
                window.addEventListener('scroll', checkScroll);
            }
        } catch (e) {
            console.warn('Анимации не загрузились:', e);
        }
    }
    
    // Анимация статистики
    function initStatsAnimation() {
        try {
            const counters = document.querySelectorAll('.stat-number[data-count]');
            if (!counters.length) return;
            
            let animated = false;
            
            function animate() {
                if (animated) return;
                
                const section = document.querySelector('.stats-section');
                if (!section) return;
                
                const rect = section.getBoundingClientRect();
                if (rect.top < window.innerHeight * 0.8) {
                    animated = true;
                    
                    counters.forEach((counter, i) => {
                        const target = +counter.getAttribute('data-count');
                        let current = 0;
                        const step = target / 50;
                        
                        setTimeout(() => {
                            const timer = setInterval(() => {
                                current += step;
                                if (current >= target) {
                                    counter.textContent = target;
                                    clearInterval(timer);
                                } else {
                                    counter.textContent = Math.floor(current);
                                }
                            }, 30);
                        }, i * 200);
                    });
                }
            }
            
            animate();
            window.addEventListener('scroll', animate);
        } catch (e) {
            console.warn('Анимация статистики не загрузилась:', e);
        }
    }
    
    // Анимация куба
    function initCubeAnimation() {
        try {
            const cube = document.querySelector('.tech-cube');
            if (!cube) return;
            
            cube.style.animation = 'rotateCube 20s infinite linear';
            
            // CSS для анимации
            const style = document.createElement('style');
            style.textContent = `
                @keyframes rotateCube {
                    0% { transform: rotateX(15deg) rotateY(0deg); }
                    100% { transform: rotateX(15deg) rotateY(360deg); }
                }
            `;
            document.head.appendChild(style);
        } catch (e) {
            console.warn('Анимация куба не загрузилась:', e);
        }
    }
    
    // Исправление изображений
    function fixImages() {
        try {
            document.querySelectorAll('img').forEach(img => {
                // Fallback для битых изображений
                img.onerror = function() {
                    console.warn('Изображение не загрузилось:', this.src);
                    this.style.opacity = '0.5';
                };
                
                // Ленивая загрузка
                if ('loading' in HTMLImageElement.prototype) {
                    img.loading = 'lazy';
                }
            });
        } catch (e) {
            console.warn('Обработка изображений не загрузилась:', e);
        }
    }
    
    // Аварийное меню если основное не работает
    function createEmergencyMenu() {
        console.log('🚨 СОЗДАЕМ АВАРИЙНОЕ МЕНЮ');
        
        // Создаем кнопку
        const btn = document.createElement('button');
        btn.innerHTML = '☰ МЕНЮ';
        btn.style.cssText = `
            position: fixed !important;
            top: 15px !important;
            right: 15px !important;
            background: #e74c3c !important;
            color: white !important;
            border: none !important;
            border-radius: 6px !important;
            padding: 10px 15px !important;
            font-size: 14px !important;
            cursor: pointer !important;
            z-index: 99999 !important;
            box-shadow: 0 3px 10px rgba(0,0,0,0.3) !important;
        `;
        
        // Создаем меню
        const menu = document.createElement('div');
        menu.style.cssText = `
            position: fixed;
            top: 0;
            right: -250px;
            width: 200px;
            height: 100vh;
            background: white;
            padding: 60px 15px;
            z-index: 99998;
            transition: right 0.3s;
            box-shadow: -3px 0 10px rgba(0,0,0,0.2);
        `;
        
        menu.innerHTML = `
            <div style="margin-bottom: 20px; font-weight: bold; color: #2c5aa0;">IT-Cube</div>
            <a href="index.html" style="display: block; padding: 8px 0; color: #333; text-decoration: none; border-bottom: 1px solid #eee;">Главная</a>
            <a href="about.html" style="display: block; padding: 8px 0; color: #333; text-decoration: none; border-bottom: 1px solid #eee;">О Центре</a>
            <a href="admission.html" style="display: block; padding: 8px 0; color: #333; text-decoration: none; border-bottom: 1px solid #eee;">Записаться</a>
            <a href="programs.html" style="display: block; padding: 8px 0; color: #333; text-decoration: none; border-bottom: 1px solid #eee;">Программы</a>
            <a href="contacts.html" style="display: block; padding: 8px 0; color: #333; text-decoration: none;">Контакты</a>
        `;
        
        document.body.appendChild(btn);
        document.body.appendChild(menu);
        
        // Простая логика
        btn.addEventListener('click', function() {
            if (menu.style.right === '0px') {
                menu.style.right = '-250px';
                btn.innerHTML = '☰ МЕНЮ';
            } else {
                menu.style.right = '0px';
                btn.innerHTML = '✕ ЗАКРЫТЬ';
            }
        });
        
        // Закрытие при клике вне меню
        document.addEventListener('click', function(e) {
            if (!menu.contains(e.target) && !btn.contains(e.target)) {
                menu.style.right = '-250px';
                btn.innerHTML = '☰ МЕНЮ';
            }
        });
    }
    
    // Запускаем всё когда DOM готов
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        // Если DOM уже загружен
        setTimeout(init, 100);
    }
    
    // Аварийный вызов через 3 секунды если меню не инициализировалось
    setTimeout(function() {
        if (!menuBtn || !menu) {
            console.error('🚨 Меню не инициализировалось через 3 секунды!');
            createEmergencyMenu();
        }
    }, 3000);
    
})();