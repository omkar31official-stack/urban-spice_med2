// =========================================
// URBAN SPICE - MAIN JAVASCRIPT
// =========================================

// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {
    
    // Initialize all functions
    initMobileMenu();
    initScrollReveal();
    initSmoothScroll();
    initMenuTabs();
    initDatePicker();
    initActiveNav();
    
});

// =========================================
// MOBILE MENU TOGGLE
// =========================================
function initMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    
    if (hamburger) {
        hamburger.addEventListener('click', function() {
            navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
            
            // Simple animation for mobile menu
            if (navLinks.style.display === 'flex') {
                navLinks.style.flexDirection = 'column';
                navLinks.style.position = 'absolute';
                navLinks.style.top = '100%';
                navLinks.style.left = '0';
                navLinks.style.width = '100%';
                navLinks.style.backgroundColor = 'rgba(0,0,0,0.95)';
                navLinks.style.padding = '2rem';
                navLinks.style.backdropFilter = 'blur(10px)';
                navLinks.style.borderBottom = '1px solid rgba(216,156,74,0.2)';
            }
        });
    }
    
    // Close mobile menu on window resize (if desktop)
    window.addEventListener('resize', function() {
        if (window.innerWidth > 900) {
            const navLinks = document.querySelector('.nav-links');
            if (navLinks) {
                navLinks.style.display = 'flex';
                navLinks.style.flexDirection = 'row';
                navLinks.style.position = 'relative';
                navLinks.style.width = 'auto';
                navLinks.style.padding = '0';
                navLinks.style.backgroundColor = 'transparent';
                navLinks.style.borderBottom = 'none';
            }
        }
    });
}

// =========================================
// SCROLL REVEAL ANIMATION
// =========================================
function initScrollReveal() {
    const reveals = document.querySelectorAll('.reveal');
    
    function checkReveal() {
        for (let i = 0; i < reveals.length; i++) {
            const windowHeight = window.innerHeight;
            const revealTop = reveals[i].getBoundingClientRect().top;
            const revealPoint = 150;
            
            if (revealTop < windowHeight - revealPoint) {
                reveals[i].classList.add('active');
            }
        }
    }
    
    // Check on initial load
    window.addEventListener('load', checkReveal);
    
    // Check on scroll
    window.addEventListener('scroll', checkReveal);
}

// =========================================
// SMOOTH SCROLL FOR ANCHOR LINKS
// =========================================
function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// =========================================
// MENU CATEGORY TABS (Menu Page)
// =========================================
function initMenuTabs() {
    const menuCats = document.querySelectorAll('.menu-cat');
    const menuItems = document.querySelectorAll('.menu-item');
    
    if (menuCats.length > 0) {
        menuCats.forEach(cat => {
            cat.addEventListener('click', function() {
                // Remove active class from all cats
                menuCats.forEach(c => c.classList.remove('active'));
                
                // Add active class to clicked cat
                this.classList.add('active');
                
                // Get category
                const category = this.getAttribute('data-category');
                
                // Filter menu items
                menuItems.forEach(item => {
                    if (category === 'all' || item.getAttribute('data-category') === category) {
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
            });
        });
    }
}

// =========================================
// DATE & TIME PICKER (Reservation Page)
// =========================================
function initDatePicker() {
    // Check if flatpickr is available and elements exist
    if (typeof flatpickr !== 'undefined') {
        // Date picker
        const datePicker = document.getElementById('datepicker');
        if (datePicker) {
            flatpickr(datePicker, {
                minDate: 'today',
                dateFormat: 'Y-m-d',
                altInput: true,
                altFormat: 'F j, Y',
                disableMobile: true
            });
        }
        
        // Time picker
        const timePicker = document.getElementById('timepicker');
        if (timePicker) {
            flatpickr(timePicker, {
                enableTime: true,
                noCalendar: true,
                dateFormat: 'H:i',
                time_24hr: true,
                minTime: '11:00',
                maxTime: '23:00'
            });
        }
    }
}

// =========================================
// ACTIVE NAVIGATION HIGHLIGHT
// =========================================
function initActiveNav() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-links a');
    
    navLinks.forEach(link => {
        const linkPage = link.getAttribute('href');
        if (linkPage === currentPage) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

// =========================================
// FORM VALIDATION (Reservation & Contact)
// =========================================
function validateForm(formId) {
    const form = document.getElementById(formId);
    if (!form) return true;
    
    const inputs = form.querySelectorAll('input[required], select[required], textarea[required]');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!input.value.trim()) {
            isValid = false;
            input.style.borderColor = '#ff4444';
            
            // Add error message
            let errorMsg = input.parentNode.querySelector('.error-message');
            if (!errorMsg) {
                errorMsg = document.createElement('span');
                errorMsg.className = 'error-message';
                errorMsg.style.color = '#ff4444';
                errorMsg.style.fontSize = '0.85rem';
                errorMsg.style.marginTop = '0.3rem';
                errorMsg.style.display = 'block';
                input.parentNode.appendChild(errorMsg);
            }
            errorMsg.textContent = 'This field is required';
        } else {
            input.style.borderColor = '';
            const errorMsg = input.parentNode.querySelector('.error-message');
            if (errorMsg) errorMsg.remove();
        }
    });
    
    return isValid;
}

// =========================================
// RESERVATION FORM SUBMIT
// =========================================
function submitReservation(event) {
    event.preventDefault();
    
    if (validateForm('reservationForm')) {
        // Show success message (in real app, would send to server)
        alert('Thank you! Your reservation request has been sent. We will confirm shortly.');
        document.getElementById('reservationForm').reset();
    }
}

// =========================================
// CONTACT FORM SUBMIT
// =========================================
function submitContact(event) {
    event.preventDefault();
    
    if (validateForm('contactForm')) {
        // Show success message
        alert('Thank you for your message! We will get back to you within 24 hours.');
        document.getElementById('contactForm').reset();
    }
}

// =========================================
// GALLERY IMAGE CLICK (Lightbox effect)
// =========================================
function initGalleryLightbox() {
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    galleryItems.forEach(item => {
        item.addEventListener('click', function() {
            const imgSrc = this.querySelector('img').src;
            const imgAlt = this.querySelector('img').alt;
            
            // Create lightbox (simple implementation)
            const lightbox = document.createElement('div');
            lightbox.style.position = 'fixed';
            lightbox.style.top = '0';
            lightbox.style.left = '0';
            lightbox.style.width = '100%';
            lightbox.style.height = '100%';
            lightbox.style.backgroundColor = 'rgba(0,0,0,0.95)';
            lightbox.style.zIndex = '2000';
            lightbox.style.display = 'flex';
            lightbox.style.alignItems = 'center';
            lightbox.style.justifyContent = 'center';
            lightbox.style.cursor = 'pointer';
            
            const img = document.createElement('img');
            img.src = imgSrc;
            img.alt = imgAlt;
            img.style.maxWidth = '90%';
            img.style.maxHeight = '90%';
            img.style.border = '3px solid var(--primary)';
            img.style.borderRadius = '10px';
            
            lightbox.appendChild(img);
            
            lightbox.addEventListener('click', function() {
                document.body.removeChild(lightbox);
            });
            
            document.body.appendChild(lightbox);
        });
    });
}

// Call gallery lightbox if on gallery page
if (document.querySelector('.gallery-masonry')) {
    initGalleryLightbox();
}