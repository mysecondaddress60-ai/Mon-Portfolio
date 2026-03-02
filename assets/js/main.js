/**
 * ═══════════════════════════════════════════════════════════════
 * 📍 PORTFOLIO - SCRIPTS
 * ═══════════════════════════════════════════════════════════════
 */

document.addEventListener('DOMContentLoaded', () => {
    // Initialiser Lucide
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
    
    // Modules
    Navigation.init();
    SmoothScroll.init();
    ProjectsFilter.init();
    ScrollReveal.init();
    FormHandler.init();
});

/**
 * Navigation
 */
const Navigation = {
    init() {
        this.header = document.getElementById('header');
        this.toggle = document.getElementById('nav-toggle');
        this.menu = document.getElementById('nav-menu');
        
        // Scroll handler
        window.addEventListener('scroll', () => {
            if (window.scrollY > 100) {
                this.header.classList.add('scrolled');
            } else {
                this.header.classList.remove('scrolled');
            }
        }, { passive: true });
        
        // Mobile toggle
        if (this.toggle) {
            this.toggle.addEventListener('click', () => {
                this.menu.classList.toggle('active');
            });
        }
    }
};

/**
 * Smooth Scroll
 */
const SmoothScroll = {
    init() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                const href = anchor.getAttribute('href');
                if (href === '#') return;
                
                const target = document.querySelector(href);
                if (target) {
                    e.preventDefault();
                    const offset = 80;
                    const position = target.offsetTop - offset;
                    
                    window.scrollTo({
                        top: position,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }
};

/**
 * Projects Filter
 */
const ProjectsFilter = {
    init() {
        this.filters = document.querySelectorAll('.projects__filter');
        this.items = document.querySelectorAll('.project-card');
        
        if (!this.filters.length) return;
        
        this.filters.forEach(filter => {
            filter.addEventListener('click', () => {
                const category = filter.dataset.filter;
                this.filter(category);
                this.updateActive(filter);
            });
        });
    },
    
    filter(category) {
        this.items.forEach(item => {
            const itemCategory = item.dataset.category;
            
            if (category === 'all' || itemCategory === category) {
                item.style.display = 'block';
                setTimeout(() => {
                    item.style.opacity = '1';
                    item.style.transform = 'scale(1)';
                }, 50);
            } else {
                item.style.opacity = '0';
                item.style.transform = 'scale(0.8)';
                setTimeout(() => {
                    item.style.display = 'none';
                }, 300);
            }
        });
    },
    
    updateActive(activeFilter) {
        this.filters.forEach(f => f.classList.remove('active'));
        activeFilter.classList.add('active');
    }
};

/**
 * Scroll Reveal
 */
const ScrollReveal = {
    init() {
        const elements = document.querySelectorAll(
            '.project-card, .service-card, .testimonial-card, ' +
            '.process__step, .about__image, .about__content'
        );
        
        if (!elements.length) return;
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });
        
        elements.forEach((el, index) => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
            observer.observe(el);
        });
        
        // Style pour revealed
        const style = document.createElement('style');
        style.textContent = `
            .revealed {
                opacity: 1 !important;
                transform: translateY(0) !important;
            }
        `;
        document.head.appendChild(style);
    }
};

/**
 * Form Handler
 */
const FormHandler = {
    init() {
        const form = document.querySelector('.contact__form');
        if (!form) return;
        
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleSubmit(form);
        });
    },
    
    handleSubmit(form) {
        const btn = form.querySelector('button[type="submit"]');
        const originalHTML = btn.innerHTML;
        
        // Loading
        btn.disabled = true;
        btn.innerHTML = '<span>Envoi en cours...</span>';
        
        // Simuler envoi
        setTimeout(() => {
            btn.innerHTML = '<span>✓ Message envoyé !</span>';
            btn.style.background = '#22c55e';
            
            setTimeout(() => {
                form.reset();
                btn.disabled = false;
                btn.innerHTML = originalHTML;
                btn.style.background = '';
            }, 3000);
        }, 1500);
    }
};