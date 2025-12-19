/**
 * LM Industrial Suppliers - Version 2 JavaScript
 * Modern Dark Theme Interactions
 */

// ========== Navbar Functionality ==========
const burger = document.getElementById('burger');
const menu = document.getElementById('menu');
const navbar = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.navbar__link');

// Toggle mobile menu
if (burger) {
    burger.addEventListener('click', () => {
        burger.classList.toggle('active');
        menu.classList.toggle('active');
        document.body.style.overflow = menu.classList.contains('active') ? 'hidden' : '';
    });
}

// Close menu when clicking a link
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        if (link.getAttribute('href').startsWith('#')) {
            menu.classList.remove('active');
            burger.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
});

// Close menu when clicking outside
document.addEventListener('click', (e) => {
    if (!menu.contains(e.target) && !burger.contains(e.target)) {
        menu.classList.remove('active');
        burger.classList.remove('active');
        document.body.style.overflow = '';
    }
});

// Navbar scroll effect
let lastScroll = 0;
window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    lastScroll = currentScroll;
});

// ========== Smooth Scrolling ==========
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');
        
        if (href && href.startsWith('#')) {
            e.preventDefault();
            const targetId = href.substring(1);
            const targetSection = document.getElementById(targetId);
            
            if (targetSection) {
                const navbarHeight = navbar.offsetHeight;
                const targetPosition = targetSection.offsetTop - navbarHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        }
    });
});

// ========== Active Link Highlighting ==========
const sections = document.querySelectorAll('section[id]');

function updateActiveLink() {
    const scrollY = window.pageYOffset;
    
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

window.addEventListener('scroll', updateActiveLink);
updateActiveLink();

// ========== Intersection Observer for Animations ==========
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }, index * 100);
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe elements for animation
const animatedElements = document.querySelectorAll(
    '.service-box, .feature-item, .info-card, .stat-card'
);

animatedElements.forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(30px)';
    element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(element);
});

// ========== Counter Animation ==========
function animateCounter(element) {
    const target = element.textContent.trim();
    const hasPlus = target.includes('+');
    const hasK = target.includes('K');
    const hasSlash = target.includes('/');
    
    if (hasSlash) return; // Skip 24/7 type values
    
    let numericValue = parseInt(target.replace(/\D/g, ''));
    if (hasK) numericValue = numericValue * 1000;
    
    const duration = 2000;
    const steps = 60;
    const stepDuration = duration / steps;
    const increment = numericValue / steps;
    let current = 0;
    
    const counter = setInterval(() => {
        current += increment;
        
        if (current >= numericValue) {
            current = numericValue;
            clearInterval(counter);
        }
        
        let displayValue = Math.floor(current);
        
        if (hasK) {
            element.textContent = (displayValue / 1000).toFixed(0) + 'K' + (hasPlus ? '+' : '');
        } else {
            element.textContent = displayValue + (hasPlus ? '+' : '');
        }
    }, stepDuration);
}

const statValues = document.querySelectorAll('.stat-card__value');
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounter(entry.target);
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

statValues.forEach(stat => {
    statsObserver.observe(stat);
});

// ========== Contact Form Handling ==========
const contactForm = document.getElementById('contact-form');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const formData = new FormData(contactForm);
        const name = formData.get('name');
        const company = formData.get('company');
        const email = formData.get('email');
        const phone = formData.get('phone');
        const message = formData.get('message');
        
        // Create WhatsApp message
        let whatsappMessage = `Hello, my name is ${name}`;
        
        if (company) {
            whatsappMessage += ` from ${company}`;
        }
        
        whatsappMessage += `.%0A%0A`;
        whatsappMessage += `Email: ${email}%0A`;
        whatsappMessage += `Phone: ${phone}%0A%0A`;
        whatsappMessage += `Message:%0A${encodeURIComponent(message)}`;
        
        // Open WhatsApp
        const whatsappURL = `https://wa.me/270847992456?text=${whatsappMessage}`;
        window.open(whatsappURL, '_blank');
        
        // Reset form
        contactForm.reset();
        
        // Show notification
        showNotification('Redirecting to WhatsApp...', 'success');
    });
}

// ========== Notification System ==========
function showNotification(message, type = 'info') {
    const existing = document.querySelector('.notification');
    if (existing) existing.remove();
    
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    
    const colors = {
        success: '#00E5A0',
        error: '#FF5757',
        info: '#7B61FF'
    };
    
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 24px;
        background: ${colors[type] || colors.info};
        color: #0A0E1A;
        padding: 16px 24px;
        border-radius: 12px;
        font-weight: 600;
        font-size: 15px;
        z-index: 10000;
        animation: slideInRight 0.3s ease;
        box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
    `;
    
    const style = document.createElement('style');
    if (!document.querySelector('#notification-styles')) {
        style.id = 'notification-styles';
        style.textContent = `
            @keyframes slideInRight {
                from { transform: translateX(400px); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
            @keyframes slideOutRight {
                from { transform: translateX(0); opacity: 1; }
                to { transform: translateX(400px); opacity: 0; }
            }
        `;
        document.head.appendChild(style);
    }
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// ========== Form Input Enhancement ==========
const formInputs = document.querySelectorAll('input, textarea');

formInputs.forEach(input => {
    input.addEventListener('focus', () => {
        input.style.borderColor = 'var(--color-primary)';
    });
    
    input.addEventListener('blur', () => {
        if (!input.value && input.hasAttribute('required')) {
            input.style.borderColor = 'var(--color-accent)';
        } else {
            input.style.borderColor = 'rgba(255, 255, 255, 0.1)';
        }
    });
});

// ========== Service Box Hover Effects ==========
const serviceBoxes = document.querySelectorAll('.service-box');

serviceBoxes.forEach(box => {
    box.addEventListener('mouseenter', () => {
        box.style.borderColor = 'var(--color-primary)';
    });
    
    box.addEventListener('mouseleave', () => {
        box.style.borderColor = 'rgba(255, 255, 255, 0.05)';
    });
});

// ========== Parallax Effect on Hero ==========
const heroBackground = document.querySelector('.hero__background');

if (heroBackground) {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const parallaxSpeed = 0.5;
        heroBackground.style.transform = `translateY(${scrolled * parallaxSpeed}px)`;
    });
}

// ========== Keyboard Accessibility ==========
document.addEventListener('keydown', (e) => {
    // Close menu with Escape
    if (e.key === 'Escape') {
        menu.classList.remove('active');
        burger.classList.remove('active');
        document.body.style.overflow = '';
    }
    
    // Navigate with arrow keys (optional enhancement)
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        const currentSection = Array.from(sections).find(section => {
            const rect = section.getBoundingClientRect();
            return rect.top <= 100 && rect.bottom > 100;
        });
        
        if (currentSection) {
            const currentIndex = Array.from(sections).indexOf(currentSection);
            let nextIndex;
            
            if (e.key === 'ArrowDown') {
                nextIndex = Math.min(currentIndex + 1, sections.length - 1);
            } else {
                nextIndex = Math.max(currentIndex - 1, 0);
            }
            
            const nextSection = sections[nextIndex];
            if (nextSection && (e.ctrlKey || e.metaKey)) {
                e.preventDefault();
                nextSection.scrollIntoView({ behavior: 'smooth' });
            }
        }
    }
});

// ========== Prevent Form Double Submission ==========
if (contactForm) {
    let isSubmitting = false;
    
    contactForm.addEventListener('submit', () => {
        if (isSubmitting) return false;
        isSubmitting = true;
        setTimeout(() => { isSubmitting = false; }, 3000);
    });
}

// ========== Page Load Animations ==========
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
    
    // Trigger stats animation if in viewport
    statValues.forEach(stat => {
        const rect = stat.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
            animateCounter(stat);
        }
    });
});

// ========== Performance: Debounce Scroll Events ==========
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

const debouncedUpdateActiveLink = debounce(updateActiveLink, 100);
window.removeEventListener('scroll', updateActiveLink);
window.addEventListener('scroll', debouncedUpdateActiveLink);

// ========== Easter Egg: Console Message ==========
console.log('%cLM Industrial Suppliers', 'font-size: 24px; font-weight: bold; color: #00E5A0; text-shadow: 0 0 10px rgba(0, 229, 160, 0.5)');
console.log('%c🛡️ We turn challenges into opportunities', 'font-size: 14px; color: #7B61FF');
console.log('%cWebsite Version 2 - Dark Theme', 'font-size: 12px; color: #999');

// ========== Button Click Analytics (Optional) ==========
const buttons = document.querySelectorAll('.btn, .whatsapp-fab');
buttons.forEach(button => {
    button.addEventListener('click', (e) => {
        const buttonText = button.textContent.trim() || 'WhatsApp FAB';
        console.log(`Button clicked: ${buttonText}`);
    });
});

// ========== Smooth Reveal on Scroll for Text Elements ==========
const textElements = document.querySelectorAll('.content__text, .service-box__description');
const textObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            textObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.2 });

textElements.forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(20px)';
    element.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    textObserver.observe(element);
});

// ========== Initialize ==========
console.log('✓ LM Industrial Suppliers v2 initialized');
