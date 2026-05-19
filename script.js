// Portfolio Website JavaScript
// Premium Cinematic Animations & Interactions

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initLoadingScreen();
    initCustomCursor();
    initScrollIndicator();
    initNavigation();
    initHeroAnimations();
    initSkillBars();
    initContactForm();
    initScrollAnimations();
    initParticles();
    initRippleEffects();
});

// Loading Screen
function initLoadingScreen() {
    const loadingScreen = document.querySelector('.loading-screen');
    
    // Simulate loading time
    setTimeout(() => {
        loadingScreen.classList.add('loaded');
        
        // Remove from DOM after animation completes
        setTimeout(() => {
            loadingScreen.style.display = 'none';
            // Start hero animations after loading
            startHeroAnimations();
        }, 800);
    }, 2000);
}

// Custom Cursor
function initCustomCursor() {
    const cursor = document.querySelector('.cursor');
    const follower = document.querySelector('.cursor-follower');
    
    // Only enable on desktop
    if (window.innerWidth > 768) {
        document.addEventListener('mousemove', (e) => {
            cursor.style.left = e.clientX + 'px';
            cursor.style.top = e.clientY + 'px';
            
            setTimeout(() => {
                follower.style.left = e.clientX + 'px';
                follower.style.top = e.clientY + 'px';
            }, 100);
        });
        
        // Interactive elements cursor effect
        const interactiveElements = document.querySelectorAll('a, button, .floating-card, .project-card, .skill-card, .tool-card, .cta-button, .submit-button, .nav-link, .social-link');
        
        interactiveElements.forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursor.style.width = '16px';
                cursor.style.height = '16px';
                follower.style.width = '60px';
                follower.style.height = '60px';
                follower.style.borderColor = 'rgba(0, 217, 255, 0.5)';
            });
            
            el.addEventListener('mouseleave', () => {
                cursor.style.width = '8px';
                cursor.style.height = '8px';
                follower.style.width = '40px';
                follower.style.height = '40px';
                follower.style.borderColor = 'rgba(0, 217, 255, 0.3)';
            });
        });
    } else {
        // Hide custom cursor on mobile
        cursor.style.display = 'none';
        follower.style.display = 'none';
    }
}

// Scroll Indicator
function initScrollIndicator() {
    const scrollProgress = document.querySelector('.scroll-progress');
    
    window.addEventListener('scroll', () => {
        const windowHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrolled = (window.scrollY / windowHeight) * 100;
        scrollProgress.style.width = scrolled + '%';
    });
}

// Navigation
function initNavigation() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('active');
        navLinks.classList.toggle('active');
    });
    
    // Close mobile menu when clicking a link
    const navItems = document.querySelectorAll('.nav-link');
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            menuToggle.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });
    
    // Navbar background on scroll
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(10, 10, 15, 0.95)';
            navbar.style.backdropFilter = 'blur(10px)';
        } else {
            navbar.style.background = 'rgba(10, 10, 15, 0.8)';
        }
    });
}

// Hero Animations
function initHeroAnimations() {
    // This function is called after loading screen
}

function startHeroAnimations() {
    // Animate hero elements sequentially
    const heroElements = document.querySelectorAll('.line, .name, .name-underline, .tagline, .cta-button');
    
    heroElements.forEach((el, index) => {
        setTimeout(() => {
            el.style.animationPlayState = 'running';
        }, index * 300);
    });
    
    // Start floating cards animations
    const floatingCards = document.querySelectorAll('.floating-card');
    floatingCards.forEach(card => {
        card.style.animationPlayState = 'running';
    });
}

// Skill Bars Animation
function initSkillBars() {
    const skillBars = document.querySelectorAll('.level-progress');
    
    // Create intersection observer for skill bars
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const skillBar = entry.target;
                const level = skillBar.getAttribute('data-level');
                skillBar.style.width = level + '%';
                
                // Animate level text
                const levelText = skillBar.parentElement.nextElementSibling;
                levelText.style.opacity = '1';
                levelText.style.transform = 'translateY(0)';
                
                observer.unobserve(skillBar);
            }
        });
    }, { threshold: 0.5 });
    
    skillBars.forEach(bar => {
        observer.observe(bar);
    });
}

// Contact Form - গুগল শিট এবং টেলিগ্রাম ইন্টিগ্রেশন এখানে করা হয়েছে
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    if (!contactForm) return;
    
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // সাবমিট বাটন লোডিং স্টেট অ্যানিমেশন
        const submitButton = contactForm.querySelector('.submit-button');
        const originalText = submitButton.querySelector('span').textContent;
        const originalIcon = submitButton.querySelector('i').className;
        
        submitButton.querySelector('span').textContent = 'Sending...';
        submitButton.querySelector('i').className = 'fas fa-spinner fa-spin';
        submitButton.disabled = true;
        
        // ফর্ম ডেটা অবজেক্ট তৈরি
        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            subject: document.getElementById('subject').value,
            message: document.getElementById('message').value
        };
        
        // ⚠️ আপনার Google Apps Script থেকে প্রাপ্ত Web App URL-টি নিচে বসান
        const webAppUrl = 'https://script.google.com/macros/s/AKfycbz1m7VnaHG1MX8fbF5rRX3x8-QS0sEW2YVFYI4u1fFOyqH--E26QkLg9J66kBCvzTN8Tw/exec';
        
        // গুগল অ্যাপস স্ক্রিপ্টে ডেটা পাঠানো (no-cors মোড ব্যবহার করা হয়েছে CORS ইস্যু এড়াতে)
        fetch(webAppUrl, {
            method: 'POST',
            mode: 'no-cors',
            cache: 'no-cache',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(formData)
        })
        .then(() => {
            // সফলভাবে মেসেজ পাঠানো সম্পন্ন হলে UI পরিবর্তন
            submitButton.querySelector('span').textContent = 'Message Sent!';
            submitButton.querySelector('i').className = 'fas fa-check';
            submitButton.style.background = '#10b981';
            
            // ফর্ম ইনপুট রিসেট এবং ফোকাস ইফেক্ট রিমুভ করা
            contactForm.reset();
            const formInputs = document.querySelectorAll('.form-group');
            formInputs.forEach(input => input.classList.remove('focused'));
            
            // ৩ সেকেন্ড পর বাটনকে আবার আগের স্বাভাবিক অবস্থায় ফিরিয়ে আনা
            setTimeout(() => {
                submitButton.querySelector('span').textContent = originalText;
                submitButton.querySelector('i').className = originalIcon;
                submitButton.style.background = '';
                submitButton.disabled = false;
            }, 3000);
        })
        .catch(error => {
            console.error('Error:', error);
            alert('Something went wrong. Please try again.');
            
            // এরর আসলে বাটন রিবুট করা
            submitButton.querySelector('span').textContent = originalText;
            submitButton.querySelector('i').className = originalIcon;
            submitButton.disabled = false;
        });
    });
    
    // Form input animations (পূর্বের মতই অক্ষুণ্ণ রয়েছে)
    const formInputs = document.querySelectorAll('.form-group input, .form-group textarea');
    
    formInputs.forEach(input => {
        // Add floating label effect
        input.addEventListener('focus', () => {
            input.parentElement.classList.add('focused');
        });
        
        input.addEventListener('blur', () => {
            if (!input.value) {
                input.parentElement.classList.remove('focused');
            }
        });
        
        // Check initial values
        if (input.value) {
            input.parentElement.classList.add('focused');
        }
    });
}

// Scroll Animations with Intersection Observer
function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('.about-card, .skill-card, .tool-card, .project-card, .contact-info, .contact-form, .section-header');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
    
    animatedElements.forEach(el => {
        observer.observe(el);
    });
}

// Background Particles
function initParticles() {
    const particlesContainer = document.getElementById('particles');
    if (!particlesContainer) return;
    const particleCount = window.innerWidth > 768 ? 50 : 20;
    
    for (let i = 0; i < particleCount; i++) {
        createParticle(particlesContainer);
    }
    
    function createParticle(container) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        
        // Random properties
        const size = Math.random() * 3 + 1;
        const posX = Math.random() * 100;
        const posY = Math.random() * 100;
        const duration = Math.random() * 20 + 10;
        const delay = Math.random() * 5;
        
        // Apply styles
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.left = `${posX}%`;
        particle.style.top = `${posY}%`;
        particle.style.opacity = Math.random() * 0.5 + 0.1;
        particle.style.animation = `float ${duration}s ease-in-out ${delay}s infinite`;
        
        container.appendChild(particle);
    }
}

// Ripple Effect for Buttons
function initRippleEffects() {
    const buttons = document.querySelectorAll('.cta-button, .submit-button, .project-link');
    
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            // Create ripple element
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            // Style ripple
            ripple.style.width = ripple.style.height = `${size}px`;
            ripple.style.left = `${x}px`;
            ripple.style.top = `${y}px`;
            ripple.classList.add('ripple');
            
            // Add to button
            this.appendChild(ripple);
            
            // Remove ripple after animation
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
    
    // Add CSS for ripple effect
    const rippleStyle = document.createElement('style');
    rippleStyle.textContent = `
        .ripple {
            position: absolute;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.5);
            transform: scale(0);
            animation: ripple-animation 0.6s linear;
        }
        
        @keyframes ripple-animation {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(rippleStyle);
}

// Parallax effect for hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    const heroContent = document.querySelector('.hero-content');
    
    if (hero && heroContent) {
        heroContent.style.transform = `translateY(${scrolled * 0.1}px)`;
    }
    
    // Animate elements on scroll
    const scrollPosition = window.scrollY + window.innerHeight;
    const elements = document.querySelectorAll('.skill-card, .tool-card, .project-card');
    
    elements.forEach(element => {
        const elementPosition = element.offsetTop;
        
        if (scrollPosition > elementPosition + 100) {
            element.classList.add('animate-in');
        }
    });
});

// Responsive adjustments
window.addEventListener('resize', () => {
    // Reinitialize cursor on resize
    initCustomCursor();
    
    // Adjust particles count
    const particlesContainer = document.getElementById('particles');
    if (particlesContainer) {
        particlesContainer.innerHTML = '';
        initParticles();
    }
});

// Add CSS for animate-in class
const animateStyle = document.createElement('style');
animateStyle.textContent = `
    .animate-in {
        animation: fadeInUp 0.8s ease forwards;
    }
    
    .skill-card, .tool-card, .project-card {
        opacity: 0;
        transform: translateY(30px);
    }
    
    .skill-card.animate-in, 
    .tool-card.animate-in, 
    .project-card.animate-in {
        opacity: 1;
        transform: translateY(0);
    }
    
    .about-card {
        opacity: 0;
        transform: translateY(30px);
    }
    
    .about-card.animate-in {
        opacity: 1;
        transform: translateY(0);
        transition: opacity 0.8s ease, transform 0.8s ease;
    }
    
    .contact-info, .contact-form {
        opacity: 0;
        transform: translateY(30px);
    }
    
    .contact-info.animate-in, 
    .contact-form.animate-in {
        opacity: 1;
        transform: translateY(0);
        transition: opacity 0.8s ease 0.2s, transform 0.8s ease 0.2s;
    }
    
    .section-header {
        opacity: 0;
        transform: translateX(-20px);
    }
    
    .section-header.animate-in {
        opacity: 1;
        transform: translateX(0);
        transition: opacity 0.8s ease, transform 0.8s ease;
    }
`;
document.head.appendChild(animateStyle);
