/* ============================================
   SMART HOTEL MANAGEMENT SYSTEM - JAVASCRIPT
   ============================================ */

// ===== DOM ELEMENTS =====
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functions
    initNavbar();
    initMobileMenu();
    initThemeToggle();
    initScrollAnimations();
    initCounterAnimation();
    initFormValidation();
    initBookingForm();
    initRoomFilter();
    initLoginForm();
    initRegisterForm();
    initContactForm();
});

// ===== NAVBAR SCROLL EFFECT =====
function initNavbar() {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;

    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

// ===== MOBILE MENU TOGGLE =====
function initMobileMenu() {
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (!mobileToggle || !navLinks) return;

    mobileToggle.addEventListener('click', function() {
        mobileToggle.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // Close menu when clicking on a link
    const navLinksItems = navLinks.querySelectorAll('a');
    navLinksItems.forEach(function(link) {
        link.addEventListener('click', function() {
            mobileToggle.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', function(e) {
        if (!mobileToggle.contains(e.target) && !navLinks.contains(e.target)) {
            mobileToggle.classList.remove('active');
            navLinks.classList.remove('active');
        }
    });
}

// ===== THEME TOGGLE (LIGHT/DARK MODE) =====
function initThemeToggle() {
    const themeToggle = document.querySelector('.theme-toggle');
    if (!themeToggle) return;

    // Check for saved theme preference
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
        document.body.classList.add('light-mode');
        themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
    } else {
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    }

    themeToggle.addEventListener('click', function() {
        document.body.classList.toggle('light-mode');
        
        if (document.body.classList.contains('light-mode')) {
            localStorage.setItem('theme', 'light');
            themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
        } else {
            localStorage.setItem('theme', 'dark');
            themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
        }
    });
}

// ===== SCROLL ANIMATIONS =====
function initScrollAnimations() {
    const scrollElements = document.querySelectorAll('.scroll-animate');
    
    if (scrollElements.length === 0) return;

    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    scrollElements.forEach(function(element) {
        observer.observe(element);
    });
}

// ===== COUNTER ANIMATION =====
function initCounterAnimation() {
    const counters = document.querySelectorAll('.counter');
    
    if (counters.length === 0) return;

    const observerOptions = {
        threshold: 0.5
    };

    const counterObserver = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.getAttribute('data-target'));
                const duration = 2000;
                const increment = target / (duration / 16);
                let current = 0;

                function updateCounter() {
                    current += increment;
                    if (current < target) {
                        counter.textContent = Math.ceil(current);
                        requestAnimationFrame(updateCounter);
                    } else {
                        counter.textContent = target;
                    }
                }

                updateCounter();
                counterObserver.unobserve(counter);
            }
        });
    }, observerOptions);

    counters.forEach(function(counter) {
        counterObserver.observe(counter);
    });
}

// ===== FORM VALIDATION =====
function initFormValidation() {
    const forms = document.querySelectorAll('.validate-form');
    
    forms.forEach(function(form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const isValid = validateForm(form);
            if (isValid) {
                showNotification('Form validation successful!', 'success');
            }
        });
    });
}

function validateForm(form) {
    let isValid = true;
    const inputs = form.querySelectorAll('input[required], select[required], textarea[required]');
    
    inputs.forEach(function(input) {
        // Remove previous error
        input.classList.remove('error');
        
        // Check empty
        if (!input.value.trim()) {
            input.classList.add('error');
            isValid = false;
            return;
        }

        // Email validation
        if (input.type === 'email' && !isValidEmail(input.value)) {
            input.classList.add('error');
            isValid = false;
            return;
        }

        // Phone validation
        if (input.type === 'tel' && !isValidPhone(input.value)) {
            input.classList.add('error');
            isValid = false;
            return;
        }

        // Password validation
        if (input.type === 'password' && input.value.length < 6) {
            input.classList.add('error');
            isValid = false;
            return;
        }
    });

    return isValid;
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function isValidPhone(phone) {
    const phoneRegex = /^[\d\s\-\+\(\)]{10,}$/;
    return phoneRegex.test(phone);
}

// ===== BOOKING FORM =====
function initBookingForm() {
    const bookingForm = document.getElementById('booking-form');
    if (!bookingForm) return;

    bookingForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Validate form
        const isValid = validateForm(bookingForm);
        if (!isValid) {
            showNotification('Please fill in all required fields correctly.', 'error');
            return;
        }

        // Get form data
        const formData = new FormData(bookingForm);
        const bookingData = {
            name: formData.get('name'),
            email: formData.get('email'),
            phone: formData.get('phone'),
            checkIn: formData.get('check-in'),
            checkOut: formData.get('check-out'),
            roomType: formData.get('room-type'),
            guests: formData.get('guests'),
            specialRequests: formData.get('special-requests')
        };

        // Calculate total nights and price
        const nights = calculateNights(bookingData.checkIn, bookingData.checkOut);
        const pricePerNight = getRoomPrice(bookingData.roomType);
        const totalPrice = nights * pricePerNight;

        // Show confirmation
        showBookingConfirmation(bookingData, nights, totalPrice);

        // Store booking (simulated)
        storeBooking(bookingData);

        // Reset form
        bookingForm.reset();
    });
}

function calculateNights(checkIn, checkOut) {
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    const diffTime = Math.abs(end - start);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : 1;
}

function getRoomPrice(roomType) {
    const prices = {
        'standard': 99,
        'deluxe': 149,
        'suite': 299
    };
    return prices[roomType] || 99;
}

function showBookingConfirmation(data, nights, totalPrice) {
    const message = `
        🎉 Booking Confirmed!
        
        Dear ${data.name},
        
        Thank you for your booking! Here are your reservation details:
        
        📅 Check-in: ${formatDate(data.checkIn)}
        📅 Check-out: ${formatDate(data.checkOut)}
        🏨 Room Type: ${capitalizeFirst(data.roomType)}
        👥 Guests: ${data.guests}
        ⏰ Duration: ${nights} night(s)
        💰 Total Price: $${totalPrice}
        
        A confirmation email has been sent to ${data.email}
        
        We look forward to welcoming you!
    `;
    
    alert(message);
}

function formatDate(dateString) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
}

function capitalizeFirst(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

function storeBooking(data) {
    // Get existing bookings from localStorage
    let bookings = JSON.parse(localStorage.getItem('bookings') || '[]');
    
    // Add new booking
    const newBooking = {
        id: Date.now(),
        ...data,
        status: 'pending',
        createdAt: new Date().toISOString()
    };
    
    bookings.push(newBooking);
    localStorage.setItem('bookings', JSON.stringify(bookings));
}

// ===== ROOM FILTER =====
function initRoomFilter() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const roomCards = document.querySelectorAll('.room-card');
    
    if (filterButtons.length === 0 || roomCards.length === 0) return;

    filterButtons.forEach(function(button) {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            filterButtons.forEach(function(btn) {
                btn.classList.remove('active');
            });
            
            // Add active class to clicked button
            button.classList.add('active');
            
            const filter = button.getAttribute('data-filter');
            
            roomCards.forEach(function(card) {
                const roomType = card.getAttribute('data-room');
                
                if (filter === 'all' || roomType === filter) {
                    card.style.display = 'block';
                    card.style.animation = 'fadeIn 0.5s ease';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
}

// ===== LOGIN FORM =====
function initLoginForm() {
    const loginForm = document.getElementById('login-form');
    if (!loginForm) return;

    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const email = loginForm.querySelector('input[type="email"]').value;
        const password = loginForm.querySelector('input[type="password"]').value;
        
        // Basic validation
        if (!email || !password) {
            showNotification('Please fill in all fields.', 'error');
            return;
        }
        
        // Demo credentials
        const validEmail = 'admin@rishitech.com';
        const validPassword = 'admin123';
        
        if (!isValidEmail(email)) {
            showNotification('Please enter a valid email address.', 'error');
            return;
        }
        
        // Check demo credentials
        if (email !== validEmail || password !== validPassword) {
            showNotification('Invalid email or password. Try admin@rishitech.com / admin123', 'error');
            return;
        }
        
        // Simulate successful login
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('userEmail', email);
        
        showNotification('Login successful! Redirecting to dashboard...', 'success');
        
        // Redirect to dashboard after 1.5 seconds
        setTimeout(function() {
            window.location.href = 'dashboard.html';
        }, 1500);
    });
}

// ===== REGISTER FORM =====
function initRegisterForm() {
    const registerForm = document.getElementById('register-form');
    if (!registerForm) return;

    registerForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = registerForm.querySelector('input[name="name"]').value;
        const email = registerForm.querySelector('input[type="email"]').value;
        const phone = registerForm.querySelector('input[type="tel"]').value;
        const password = registerForm.querySelector('input[type="password"]').value;
        
        // Basic validation
        if (!name || !email || !phone || !password) {
            showNotification('Please fill in all fields.', 'error');
            return;
        }
        
        if (!isValidEmail(email)) {
            showNotification('Please enter a valid email address.', 'error');
            return;
        }
        
        if (!isValidPhone(phone)) {
            showNotification('Please enter a valid phone number.', 'error');
            return;
        }
        
        if (password.length < 6) {
            showNotification('Password must be at least 6 characters.', 'error');
            return;
        }
        
        // Store user data (simulated)
        const userData = {
            name: name,
            email: email,
            phone: phone,
            registeredAt: new Date().toISOString()
        };
        
        localStorage.setItem('registeredUser', JSON.stringify(userData));
        
        showNotification('Registration successful! Redirecting to login...', 'success');
        
        // Redirect to login after 1.5 seconds
        setTimeout(function() {
            window.location.href = 'login.html';
        }, 1500);
    });
}

// ===== CONTACT FORM =====
function initContactForm() {
    const contactForm = document.getElementById('contact-form');
    if (!contactForm) return;

    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const isValid = validateForm(contactForm);
        if (!isValid) {
            showNotification('Please fill in all required fields.', 'error');
            return;
        }
        
        const formData = new FormData(contactForm);
        const name = formData.get('name');
        const email = formData.get('email');
        const subject = formData.get('subject');
        const message = formData.get('message');
        
        // Store message (simulated)
        let messages = JSON.parse(localStorage.getItem('contactMessages') || '[]');
        messages.push({
            id: Date.now(),
            name: name,
            email: email,
            subject: subject,
            message: message,
            createdAt: new Date().toISOString()
        });
        localStorage.setItem('contactMessages', JSON.stringify(messages));
        
        showNotification('Message sent successfully! We will get back to you soon.', 'success');
        
        contactForm.reset();
    });
}

// ===== NOTIFICATION SYSTEM =====
function showNotification(message, type) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'notification notification-' + type;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-icon">
                ${type === 'success' ? '✓' : '✕'}
            </span>
            <span class="notification-message">${message}</span>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#22c55e' : '#ef4444'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 10px;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
        z-index: 10000;
        animation: slideInRight 0.3s ease;
        max-width: 350px;
    `;
    
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(function() {
        notification.style.animation = 'fadeOut 0.3s ease';
        setTimeout(function() {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// ===== DASHBOARD FUNCTIONS =====
function loadDashboardData() {
    // Load bookings
    const bookings = JSON.parse(localStorage.getItem('bookings') || '[]');
    displayBookings(bookings);
    
    // Update stats
    updateStats(bookings);
}

function displayBookings(bookings) {
    const tableBody = document.querySelector('.bookings-table-body');
    if (!tableBody) return;

    if (bookings.length === 0) {
        tableBody.innerHTML = '<tr><td colspan="6" style="text-align: center;">No bookings found</td></tr>';
        return;
    }

    tableBody.innerHTML = bookings.map(function(booking) {
        return `
            <tr>
                <td>#${booking.id}</td>
                <td>${booking.name}</td>
                <td>${booking.email}</td>
                <td>${capitalizeFirst(booking.roomType)}</td>
                <td>${formatDate(booking.checkIn)}</td>
                <td>
                    <span class="status-badge status-${booking.status}">
                        ${capitalizeFirst(booking.status)}
                    </span>
                </td>
            </tr>
        `;
    }).join('');
}

function updateStats(bookings) {
    const totalBookingsEl = document.getElementById('total-bookings');
    const confirmedBookingsEl = document.getElementById('confirmed-bookings');
    const pendingBookingsEl = document.getElementById('pending-bookings');
    
    if (totalBookingsEl) {
        totalBookingsEl.textContent = bookings.length;
    }
    
    if (confirmedBookingsEl) {
        const confirmed = bookings.filter(b => b.status === 'confirmed').length;
        confirmedBookingsEl.textContent = confirmed;
    }
    
    if (pendingBookingsEl) {
        const pending = bookings.filter(b => b.status === 'pending').length;
        pendingBookingsEl.textContent = pending;
    }
}

// ===== IMAGE SLIDER =====
function initImageSlider() {
    const slider = document.querySelector('.image-slider');
    if (!slider) return;

    const slides = slider.querySelectorAll('.slide');
    const prevBtn = slider.querySelector('.slider-prev');
    const nextBtn = slider.querySelector('.slider-next');
    
    let currentSlide = 0;

    function showSlide(index) {
        slides.forEach(function(slide, i) {
            slide.style.display = i === index ? 'block' : 'none';
        });
    }

    function nextSlide() {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    }

    function prevSlide() {
        currentSlide = (currentSlide - 1 + slides.length) % slides.length;
        showSlide(currentSlide);
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', nextSlide);
    }
    
    if (prevBtn) {
        prevBtn.addEventListener('click', prevSlide);
    }

    // Auto slide
    setInterval(nextSlide, 5000);
}

// ===== ADD TO FAVORITES =====
function addToFavorites(roomId) {
    let favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
    
    if (!favorites.includes(roomId)) {
        favorites.push(roomId);
        localStorage.setItem('favorites', JSON.stringify(favorites));
        showNotification('Room added to favorites!', 'success');
    } else {
        showNotification('Room is already in favorites!', 'error');
    }
}

// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ===== LOAD MORE FUNCTIONALITY =====
function initLoadMore() {
    const loadMoreBtn = document.querySelector('.load-more-btn');
    if (!loadMoreBtn) return;

    loadMoreBtn.addEventListener('click', function() {
        // Simulate loading more items
        showNotification('Loading more rooms...', 'success');
    });
}

// ===== SEARCH FUNCTIONALITY =====
function initSearch() {
    const searchInput = document.querySelector('.search-input');
    const searchResults = document.querySelector('.search-results');
    
    if (!searchInput) return;

    searchInput.addEventListener('input', function(e) {
        const query = e.target.value.toLowerCase();
        
        if (query.length < 2) {
            if (searchResults) {
                searchResults.style.display = 'none';
            }
            return;
        }

        // Search through rooms (in real app, this would be an API call)
        const rooms = document.querySelectorAll('.room-card');
        rooms.forEach(function(room) {
            const title = room.querySelector('.room-title').textContent.toLowerCase();
            const match = title.includes(query);
            room.style.display = match ? 'block' : 'none';
        });
    });
}

// ===== LOGOUT FUNCTION =====
function logout() {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('userEmail');
    window.location.href = 'login.html';
}

// ===== CHECK AUTH =====
function checkAuth() {
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    if (!isLoggedIn) {
        window.location.href = 'login.html';
    }
}

// Export functions for use in other scripts
window.SmartHotel = {
    showNotification: showNotification,
    validateForm: validateForm,
    logout: logout,
    checkAuth: checkAuth
};
