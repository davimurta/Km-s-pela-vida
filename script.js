// ========================================
// VARIÁVEIS GLOBAIS
// ========================================

const navbar = document.getElementById('navbar');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navLinks = document.getElementById('navLinks');
const scrollToTopBtn = document.getElementById('scrollToTop');

// ========================================
// NAVEGAÇÃO
// ========================================

// Scroll behavior para navbar
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
        scrollToTopBtn.classList.add('show');
    } else {
        navbar.classList.remove('scrolled');
        scrollToTopBtn.classList.remove('show');
    }
});

// Menu mobile toggle
mobileMenuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    const icon = mobileMenuBtn.querySelector('i');

    if (navLinks.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
    } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    }
});

// Fechar menu mobile ao clicar em um link
navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        const icon = mobileMenuBtn.querySelector('i');
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    });
});

// Scroll to top
scrollToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ========================================
// FILTROS DE EVENTOS
// ========================================

const filterBtns = document.querySelectorAll('.filter-btn');
const eventoItems = document.querySelectorAll('.evento-item');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active de todos os botões
        filterBtns.forEach(b => b.classList.remove('active'));
        // Adiciona active ao botão clicado
        btn.classList.add('active');

        const filter = btn.getAttribute('data-filter');

        eventoItems.forEach(item => {
            if (filter === 'all') {
                item.style.display = 'grid';
                setTimeout(() => {
                    item.style.opacity = '1';
                    item.style.transform = 'translateY(0)';
                }, 10);
            } else {
                const categories = item.getAttribute('data-category');
                if (categories.includes(filter)) {
                    item.style.display = 'grid';
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'translateY(0)';
                    }, 10);
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'translateY(20px)';
                    setTimeout(() => {
                        item.style.display = 'none';
                    }, 300);
                }
            }
        });
    });
});

// ========================================
// FILTROS DO BLOG
// ========================================

const categoryBtns = document.querySelectorAll('.category-btn');
const blogPosts = document.querySelectorAll('.blog-post');

categoryBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active de todos os botões
        categoryBtns.forEach(b => b.classList.remove('active'));
        // Adiciona active ao botão clicado
        btn.classList.add('active');

        const category = btn.getAttribute('data-category');

        blogPosts.forEach(post => {
            if (category === 'all') {
                post.style.display = 'block';
                setTimeout(() => {
                    post.style.opacity = '1';
                    post.style.transform = 'translateY(0)';
                }, 10);
            } else {
                const postCategory = post.getAttribute('data-category');
                if (postCategory === category) {
                    post.style.display = 'block';
                    setTimeout(() => {
                        post.style.opacity = '1';
                        post.style.transform = 'translateY(0)';
                    }, 10);
                } else {
                    post.style.opacity = '0';
                    post.style.transform = 'translateY(20px)';
                    setTimeout(() => {
                        post.style.display = 'none';
                    }, 300);
                }
            }
        });
    });
});

// ========================================
// VALORES DE DOAÇÃO
// ========================================

const valorBtns = document.querySelectorAll('.valor-btn');

valorBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove selected de todos os botões no mesmo card
        const card = btn.closest('.apoie-card');
        const btnsInCard = card.querySelectorAll('.valor-btn');
        btnsInCard.forEach(b => b.classList.remove('selected'));

        // Adiciona selected ao botão clicado
        btn.classList.add('selected');

        // Limpa o campo de valor customizado
        const customInput = card.querySelector('.custom-valor');
        if (customInput) {
            customInput.value = '';
        }
    });
});

// ========================================
// FORMULÁRIOS
// ========================================

// Formulário "Levar para minha cidade"
const levarForm = document.querySelector('.levar-form');
if (levarForm) {
    levarForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Simular envio
        const submitBtn = levarForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;

        submitBtn.textContent = 'Enviando...';
        submitBtn.disabled = true;

        setTimeout(() => {
            alert('Obrigado! Recebemos sua proposta e entraremos em contato em breve.');
            levarForm.reset();
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }, 1500);
    });
}

// Formulário de Newsletter
const newsletterForm = document.querySelector('.newsletter-form');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const submitBtn = newsletterForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        const email = newsletterForm.querySelector('input[type="email"]').value;

        submitBtn.textContent = 'Inscrevendo...';
        submitBtn.disabled = true;

        setTimeout(() => {
            alert(`Obrigado! Você receberá nossas novidades em ${email}`);
            newsletterForm.reset();
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }, 1500);
    });
}

// ========================================
// ANIMAÇÕES AO SCROLL
// ========================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Elementos para animar
const animateOnScroll = document.querySelectorAll(`
    .evento-card,
    .depoimento,
    .sm-card,
    .blog-post,
    .cidade-card,
    .comunidade-card,
    .apoie-card
`);

animateOnScroll.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// ========================================
// CONTADOR DE IMPACTO (ANIMAÇÃO DE NÚMEROS)
// ========================================

function animateValue(element, start, end, duration) {
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        const value = Math.floor(progress * (end - start) + start);

        // Formatar número
        if (end >= 1000) {
            element.textContent = value.toLocaleString('pt-BR') + '+';
        } else if (element.textContent.includes('R$')) {
            element.textContent = 'R$ ' + value + 'k';
        } else {
            element.textContent = value;
        }

        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
}

// Observer para estatísticas
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
            entry.target.classList.add('counted');
            const stats = entry.target.querySelectorAll('.stat h4');

            stats.forEach(stat => {
                const text = stat.textContent;

                if (text.includes('15.000')) {
                    animateValue(stat, 0, 15000, 2000);
                } else if (text.includes('45')) {
                    animateValue(stat, 0, 45, 1500);
                } else if (text.includes('15')) {
                    animateValue(stat, 0, 15, 1500);
                } else if (text.includes('250k')) {
                    stat.textContent = 'R$ 0k';
                    animateValue(stat, 0, 250, 2000);
                }
            });
        }
    });
}, { threshold: 0.5 });

const impactoStats = document.querySelector('.impacto-stats');
if (impactoStats) {
    statsObserver.observe(impactoStats);
}

// ========================================
// SMOOTH SCROLL PARA LINKS INTERNOS
// ========================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');

        // Ignora links vazios ou que são apenas "#"
        if (href === '#' || href === '') {
            e.preventDefault();
            return;
        }

        const target = document.querySelector(href);

        if (target) {
            e.preventDefault();

            const navbarHeight = navbar.offsetHeight;
            const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navbarHeight;

            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ========================================
// DEPOIMENTOS SLIDER (AUTO-ROTATE)
// ========================================

const depoimentosSlider = document.querySelector('.depoimentos-slider');
if (depoimentosSlider) {
    const depoimentos = depoimentosSlider.querySelectorAll('.depoimento');
    let currentDepoimento = 0;

    // Adicionar indicadores
    const indicatorsContainer = document.createElement('div');
    indicatorsContainer.className = 'depoimentos-indicators';
    indicatorsContainer.style.cssText = `
        display: flex;
        justify-content: center;
        gap: 10px;
        margin-top: 2rem;
    `;

    depoimentos.forEach((_, index) => {
        const indicator = document.createElement('button');
        indicator.style.cssText = `
            width: 12px;
            height: 12px;
            border-radius: 50%;
            border: 2px solid white;
            background: ${index === 0 ? 'white' : 'transparent'};
            cursor: pointer;
            transition: all 0.3s ease;
        `;
        indicator.addEventListener('click', () => goToDepoimento(index));
        indicatorsContainer.appendChild(indicator);
    });

    depoimentosSlider.parentElement.appendChild(indicatorsContainer);

    function goToDepoimento(index) {
        currentDepoimento = index;
        updateDepoimentos();
    }

    function updateDepoimentos() {
        depoimentos.forEach((dep, idx) => {
            if (idx === currentDepoimento) {
                dep.style.display = 'block';
                dep.style.animation = 'fadeInUp 0.6s ease';
            } else {
                dep.style.display = 'none';
            }
        });

        const indicators = indicatorsContainer.querySelectorAll('button');
        indicators.forEach((ind, idx) => {
            ind.style.background = idx === currentDepoimento ? 'white' : 'transparent';
        });
    }

    // Auto-rotate a cada 5 segundos
    setInterval(() => {
        currentDepoimento = (currentDepoimento + 1) % depoimentos.length;
        updateDepoimentos();
    }, 5000);

    // Inicializar
    updateDepoimentos();
}

// ========================================
// LOADING INICIAL
// ========================================

window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';

    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// ========================================
// CONSOLE MESSAGE
// ========================================

console.log('%c🏃‍♂️ Km Pela Vida', 'font-size: 24px; font-weight: bold; color: #3d8bff;');
console.log('%cTransformando vidas através do movimento', 'font-size: 14px; color: #ffff00; background: #3d8bff; padding: 5px 10px;');
console.log('%cFeito com ❤️ para pessoas que acreditam na transformação', 'font-size: 12px; color: #666;');

// ========================================
// ACCESSIBILITY IMPROVEMENTS
// ========================================

// Adicionar aria-labels dinamicamente
document.querySelectorAll('button:not([aria-label])').forEach(btn => {
    if (!btn.textContent.trim()) {
        btn.setAttribute('aria-label', 'Botão de ação');
    }
});

// Trap focus no mobile menu quando aberto
navLinks.addEventListener('keydown', (e) => {
    if (!navLinks.classList.contains('active')) return;

    const focusableElements = navLinks.querySelectorAll('a, button');
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    if (e.key === 'Tab') {
        if (e.shiftKey) {
            if (document.activeElement === firstElement) {
                e.preventDefault();
                lastElement.focus();
            }
        } else {
            if (document.activeElement === lastElement) {
                e.preventDefault();
                firstElement.focus();
            }
        }
    }

    if (e.key === 'Escape') {
        navLinks.classList.remove('active');
        mobileMenuBtn.querySelector('i').classList.remove('fa-times');
        mobileMenuBtn.querySelector('i').classList.add('fa-bars');
        mobileMenuBtn.focus();
    }
});

// ========================================
// PERFORMANCE OPTIMIZATION
// ========================================

// Lazy loading para imagens (quando adicionar imagens reais)
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    imageObserver.unobserve(img);
                }
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// Debounce para resize events
let resizeTimeout;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
        // Ações após resize
        if (window.innerWidth > 968 && navLinks.classList.contains('active')) {
            navLinks.classList.remove('active');
            mobileMenuBtn.querySelector('i').classList.remove('fa-times');
            mobileMenuBtn.querySelector('i').classList.add('fa-bars');
        }
    }, 250);
});

// ========================================
// EASTER EGG
// ========================================

let konamiCode = [];
const konamiPattern = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.key);
    konamiCode.splice(-konamiPattern.length - 1, konamiCode.length - konamiPattern.length);

    if (konamiCode.join('').includes(konamiPattern.join(''))) {
        document.body.style.animation = 'rainbow 2s linear infinite';
        setTimeout(() => {
            document.body.style.animation = '';
            alert('🎉 Você encontrou o segredo! Continue espalhando amor e movimento! 🏃‍♂️💙');
        }, 2000);
    }
});

// Adicionar keyframes para o easter egg
const style = document.createElement('style');
style.textContent = `
    @keyframes rainbow {
        0% { filter: hue-rotate(0deg); }
        100% { filter: hue-rotate(360deg); }
    }
`;
document.head.appendChild(style);
