// Internationalization
const translations = {
    ro: {
        nav: {
            about: 'Despre',
            projects: 'Proiecte',
            skills: 'Skills',
            contact: 'Contact'
        },
        hero: {
            subtitle: 'Student în Informatică, pasionat de programare și tehnologie.',
            cv: 'Descarcă CV'
        },
        about: {
            title: 'Despre mine',
            content: 'Hey! mă numesc Bogdan și sunt din Republica Moldova. Sunt student la Informatică, interesat de algoritmi, dezvoltare software și rezolvarea problemelor complexe. Îmi place să construiesc aplicații utile și să învăț continuu tehnologii noi.'
        },
        skills: {
            title: 'Skills & Tools'
        },
        projects: {
            title: 'Proiecte',
            demo: 'Live Demo',
            project1: {
                desc: 'Aplicație care ajută la gestionarea produselor unei cafenele.'
            },
            project2: {
                desc: 'Aplicație pentru care permite prin prisma unui LLM antrenarea lui pentru a detecta de cine a fost scris un text'
            },
            project3: {
                desc: 'Site personal construit cu HTML, CSS și JavaScript.'
            }
        },
        cv: {
            title: 'Previzualizare CV',
            download: 'Descarcă CV'
        },
        contact: {
            title: 'Let\'s connect',
            subtitle: 'Sunt mereu deschis la colaborări interesante și proiecte noi.',
            button: 'Trimite un mesaj'
        }
    },
    en: {
        nav: {
            about: 'About',
            projects: 'Projects',
            skills: 'Skills',
            contact: 'Contact'
        },
        hero: {
            subtitle: 'Computer Science student, passionate about programming and technology.',
            cv: 'Download CV'
        },
        about: {
            title: 'About me',
            content: 'I am a Computer Science student interested in algorithms, software development and solving complex problems. I enjoy building useful applications and continuously learning new technologies.'
        },
        skills: {
            title: 'Skills & Tools'
        },
        projects: {
            title: 'Projects',
            demo: 'Live Demo',
            project1: {
                desc: 'Application that helps manage a cafes products.'
            },
            project2: {
                desc: 'Application that allows, through the lens of an LLM, to train it to detect who wrote a text'
            },
            project3: {
                desc: 'Personal website built with HTML, CSS and JavaScript.'
            }
        },
        cv: {
            title: 'CV Preview',
            download: 'Download CV'
        },
        contact: {
            title: 'Let\'s connect',
            subtitle: 'I\'m always open to interesting collaborations and new projects.',
            button: 'Send a message'
        }
    }
};

// Current language
let currentLang = 'ro';

// Function to update content based on language
function updateLanguage(lang) {
    currentLang = lang;
    
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const keys = element.getAttribute('data-i18n').split('.');
        let translation = translations[lang];
        
        for (let key of keys) {
            if (translation) translation = translation[key];
        }
        
        if (translation) {
            element.textContent = translation;
        }
    });
    
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.lang === lang);
    });
    
    localStorage.setItem('preferred-language', lang);
}

// Loading Screen
function initLoadingScreen() {
    const loader = document.querySelector('.loader-wrapper');
    
    window.addEventListener('load', () => {
        setTimeout(() => {
            loader.classList.add('hidden');
        }, 500);
    });
}

// Progress Bar
function initProgressBar() {
    window.addEventListener('scroll', () => {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        document.querySelector('.progress-bar').style.width = scrolled + '%';
    });
}

// Back to Top Button
function initBackToTop() {
    const backToTop = document.getElementById('back-to-top');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    });
    
    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// Color Theme Picker
function initThemePicker() {
    const toggle = document.getElementById('themePickerToggle');
    const colors = document.getElementById('themePickerColors');
    const root = document.documentElement;
    
    // Theme colors
    const themes = {
        blue: { primary: '#4ea1ff', gradient: ['#4ea1ff', '#a78bfa'] },
        purple: { primary: '#a78bfa', gradient: ['#a78bfa', '#f472b6'] },
        green: { primary: '#4ade80', gradient: ['#4ade80', '#60a5fa'] },
        pink: { primary: '#f472b6', gradient: ['#f472b6', '#c084fc'] },
        orange: { primary: '#fb923c', gradient: ['#fb923c', '#f87171'] }
    };
    
    // Toggle color picker
    toggle.addEventListener('click', (e) => {
        e.stopPropagation();
        colors.classList.toggle('show');
    });
    
    // Close when clicking outside
    document.addEventListener('click', (e) => {
        if (!toggle.contains(e.target) && !colors.contains(e.target)) {
            colors.classList.remove('show');
        }
    });
    
    // Apply theme
    document.querySelectorAll('.color-option').forEach(option => {
        option.addEventListener('click', () => {
            const color = option.dataset.color;
            const theme = themes[color];
            
            // Update CSS variables
            root.style.setProperty('--primary-color', theme.primary);
            root.style.setProperty('--primary-gradient', `linear-gradient(135deg, ${theme.gradient[0]}, ${theme.gradient[1]})`);
            
            // Update active state
            document.querySelectorAll('.color-option').forEach(opt => {
                opt.classList.remove('active');
            });
            option.classList.add('active');
            
            // Save preference
            localStorage.setItem('theme-color', color);
            
            // Close picker
            colors.classList.remove('show');
        });
    });
    
    // Load saved theme
    const savedColor = localStorage.getItem('theme-color');
    if (savedColor && themes[savedColor]) {
        const theme = themes[savedColor];
        root.style.setProperty('--primary-color', theme.primary);
        root.style.setProperty('--primary-gradient', `linear-gradient(135deg, ${theme.gradient[0]}, ${theme.gradient[1]})`);
        
        document.querySelectorAll('.color-option').forEach(opt => {
            if (opt.dataset.color === savedColor) {
                opt.classList.add('active');
            }
        });
    } else {
        // Default active
        document.querySelector('[data-color="blue"]').classList.add('active');
    }
}

// Copy Email Function
window.copyEmail = function() {
    const email = 'bogdan@example.com';
    navigator.clipboard.writeText(email).then(() => {
        const btn = document.querySelector('.copy-btn');
        const originalIcon = btn.innerHTML;
        
        // Show success feedback
        btn.innerHTML = '<i data-lucide="check"></i>';
        btn.classList.add('copied');
        
        // Show toast notification
        showToast('Email copiat în clipboard!', 'success');
        
        // Reset after 2 seconds
        setTimeout(() => {
            btn.innerHTML = originalIcon;
            btn.classList.remove('copied');
            lucide.createIcons();
        }, 2000);
    }).catch(() => {
        showToast('Eroare la copierea email-ului', 'error');
    });
};

// Toast Notification
function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.classList.add('show');
    }, 100);
    
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => {
            toast.remove();
        }, 300);
    }, 3000);
}

// Scroll Animation
function initScrollAnimation() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('section').forEach((section) => {
        observer.observe(section);
    });
}

// Particles Background
function initParticles() {
    particlesJS('particles-js', {
        particles: {
            number: {
                value: 80,
                density: {
                    enable: true,
                    value_area: 800
                }
            },
            color: {
                value: '#4ea1ff'
            },
            shape: {
                type: 'circle'
            },
            opacity: {
                value: 0.5,
                random: false,
                anim: {
                    enable: false
                }
            },
            size: {
                value: 3,
                random: true,
                anim: {
                    enable: false
                }
            },
            line_linked: {
                enable: true,
                distance: 150,
                color: '#4ea1ff',
                opacity: 0.4,
                width: 1
            },
            move: {
                enable: true,
                speed: 2,
                direction: 'none',
                random: false,
                straight: false,
                out_mode: 'out',
                bounce: false
            }
        },
        interactivity: {
            detect_on: 'canvas',
            events: {
                onhover: {
                    enable: true,
                    mode: 'grab'
                },
                onclick: {
                    enable: true,
                    mode: 'push'
                },
                resize: true
            },
            modes: {
                grab: {
                    distance: 140,
                    line_linked: {
                        opacity: 1
                    }
                },
                push: {
                    particles_nb: 4
                }
            }
        },
        retina_detect: true
    });
}

// Language Switcher
function initLanguageSwitcher() {
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            updateLanguage(btn.dataset.lang);
        });
    });
    
    const savedLang = localStorage.getItem('preferred-language');
    if (savedLang && (savedLang === 'ro' || savedLang === 'en')) {
        updateLanguage(savedLang);
    }
}

// Initialize Icons
function initIcons() {
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
}

// Initialize Everything
document.addEventListener('DOMContentLoaded', () => {
    initLoadingScreen();
    initProgressBar();
    initBackToTop();
    initThemePicker();
    initScrollAnimation();
    initParticles();
    initLanguageSwitcher();
    initIcons();
    
    // Update particles color when theme changes
    const observer = new MutationObserver((mutations) => {
        mutations.forEach((mutation) => {
            if (mutation.attributeName === 'style') {
                const color = getComputedStyle(document.documentElement)
                    .getPropertyValue('--primary-color').trim();
                if (window.pJSDom && window.pJSDom[0]) {
                    window.pJSDom[0].pJS.particles.color.value = color;
                    window.pJSDom[0].pJS.particles.line_linked.color = color;
                    window.pJSDom[0].pJS.fn.particlesRefresh();
                }
            }
        });
    });
    
    observer.observe(document.documentElement, { attributes: true });
});