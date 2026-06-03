/**
 * OBEDTECH - INTERACTIVE CLIENT LOGIC
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================
    // 1. HEADER & SCROLL BEHAVIOR
    // ==========================================
    const header = document.querySelector('.header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // ==========================================
    // 2. MOBILE MENU TOGGLE
    // ==========================================
    const burgerMenu = document.getElementById('burger-menu');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (burgerMenu && navMenu) {
        burgerMenu.addEventListener('click', () => {
            const isExpanded = burgerMenu.getAttribute('aria-expanded') === 'true';
            burgerMenu.setAttribute('aria-expanded', !isExpanded);
            burgerMenu.classList.toggle('active');
            navMenu.classList.toggle('active');
            // Prevent body scroll when menu is active
            document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
        });

        // Close menu when clicking on a link
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                burgerMenu.setAttribute('aria-expanded', 'false');
                burgerMenu.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }

    // ==========================================
    // 3. DYNAMIC ACTIVE NAV HIGHLIGHT
    // ==========================================
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        const href = link.getAttribute('href');
        if (href === currentPath || (currentPath === 'index.html' && href === '#')) {
            link.classList.add('active');
        }
    });

    // ==========================================
    // 4. SCROLL ANIMATIONS (INTERSECTION OBSERVER)
    // ==========================================
    const animateElements = document.querySelectorAll('.service-card, .about-content, .about-visual, .form-wrapper, .info-wrapper');
    
    const animateOptions = {
        root: null,
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };

    const animateObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target); // Trigger animation once
            }
        });
    }, animateOptions);

    // Initial styles for animations
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1), transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)';
        animateObserver.observe(el);
    });

    // ==========================================
    // 5. CONTACT FORM VALIDATION & SIMULATION
    // ==========================================
    const form = document.getElementById('contact-form');
    const submitBtn = document.getElementById('submit-btn');
    const successFeedback = document.getElementById('form-success');
    const errorFeedback = document.getElementById('form-error');

    if (form) {
        // Validation patterns
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        // Allows optional country code and spaces/dashes
        const phoneRegex = /^[+]?[0-9\s-]{8,15}$/;

        const validateField = (input) => {
            const group = input.parentElement;
            let isValid = true;

            // Trim values
            const value = input.value.trim();

            if (value === '') {
                isValid = false;
            } else if (input.type === 'email' && !emailRegex.test(value)) {
                isValid = false;
            } else if (input.type === 'tel' && !phoneRegex.test(value)) {
                isValid = false;
            }

            if (!isValid) {
                group.classList.add('invalid');
            } else {
                group.classList.remove('invalid');
            }

            return isValid;
        };

        // Realtime validation on input change/blur
        const formInputs = form.querySelectorAll('input, textarea');
        formInputs.forEach(input => {
            input.addEventListener('blur', () => validateField(input));
            input.addEventListener('input', () => {
                // If it was invalid, clear the error status once user corrects it
                if (input.parentElement.classList.contains('invalid')) {
                    validateField(input);
                }
            });
        });

        // Submit listener
        form.addEventListener('submit', (e) => {
            e.preventDefault();

            // Hide previous feedbacks
            successFeedback.style.display = 'none';
            errorFeedback.style.display = 'none';

            let isFormValid = true;

            // Validate all inputs
            formInputs.forEach(input => {
                const isFieldValid = validateField(input);
                if (!isFieldValid) {
                    isFormValid = false;
                }
            });

            if (isFormValid) {
                // Perform visual loading
                submitBtn.classList.add('loading');
                submitBtn.disabled = true;

                // Gather data
                const formData = {
                    nom: document.getElementById('form-firstname').value + " " + document.getElementById('form-lastname').value,
                    email: document.getElementById('form-email').value,
                    telephone: document.getElementById('form-phone').value,
                    message: document.getElementById('form-message').value,
                    _subject: "Nouveau message sur le site ObedTech",
                    _template: "table" // Stylize email nicely
                };

                // 1. Send Email via FormSubmit (AJAX)
                fetch("https://formsubmit.co/ajax/obedheshima02@gmail.com", {
                    method: "POST",
                    headers: { 
                        'Content-Type': 'application/json',
                        'Accept': 'application/json'
                    },
                    body: JSON.stringify(formData)
                })
                .then(response => response.json())
                .then(data => {
                    submitBtn.classList.remove('loading');
                    submitBtn.disabled = false;
                    
                    // Show success block
                    successFeedback.style.display = 'flex';
                    
                    // 2. Open WhatsApp with pre-filled message
                    const waText = `Bonjour ObedTech,\nJe vous contacte depuis votre site web.\n\n*Nom* : ${formData.nom}\n*Email* : ${formData.email}\n*Téléphone* : ${formData.telephone}\n\n*Problème / Message* :\n${formData.message}`;
                    const waUrl = `https://wa.me/243980860070?text=${encodeURIComponent(waText)}`;
                    window.open(waUrl, '_blank');

                    form.reset(); // Clear all fields
                    
                    // Hide success block after 8 seconds
                    setTimeout(() => {
                        successFeedback.style.display = 'none';
                    }, 8000);
                })
                .catch(error => {
                    submitBtn.classList.remove('loading');
                    submitBtn.disabled = false;
                    errorFeedback.style.display = 'flex';
                    console.error(error);
                    setTimeout(() => {
                        errorFeedback.style.display = 'none';
                    }, 4000);
                });
            } else {
                // Show generic validation error alert
                errorFeedback.style.display = 'flex';
                setTimeout(() => {
                    errorFeedback.style.display = 'none';
                }, 4000);
            }
        });
    }


});
