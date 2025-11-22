// ===================================
// CareSync - JavaScript Functions
// ===================================

// ===================================
// Registration Form Validation
// ===================================

function validateRegisterForm(event) {
    event.preventDefault();
    
    // Clear previous error messages
    clearErrors();
    
    let isValid = true;
    
    // Get form values
    const email = document.getElementById('email').value.trim();
    const username = document.getElementById('username').value.trim();
    const firstName = document.getElementById('firstName').value.trim();
    const lastName = document.getElementById('lastName').value.trim();
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    const gender = document.getElementById('gender').value;
    const terms = document.getElementById('terms').checked;
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) {
        showError('emailError', 'Email is required');
        isValid = false;
    } else if (!emailRegex.test(email)) {
        showError('emailError', 'Please enter a valid email address');
        isValid = false;
    }
    
    // Username validation
    if (!username) {
        showError('usernameError', 'Username is required');
        isValid = false;
    } else if (username.length < 3) {
        showError('usernameError', 'Username must be at least 3 characters');
        isValid = false;
    }
    
    // First name validation
    if (!firstName) {
        showError('firstNameError', 'First name is required');
        isValid = false;
    } else if (firstName.length < 2) {
        showError('firstNameError', 'First name must be at least 2 characters');
        isValid = false;
    }
    
    // Last name validation
    if (!lastName) {
        showError('lastNameError', 'Last name is required');
        isValid = false;
    } else if (lastName.length < 2) {
        showError('lastNameError', 'Last name must be at least 2 characters');
        isValid = false;
    }
    
    // Password validation
    if (!password) {
        showError('passwordError', 'Password is required');
        isValid = false;
    } else if (password.length < 8) {
        showError('passwordError', 'Password must be at least 8 characters');
        isValid = false;
    }
    
    // Confirm password validation
    if (!confirmPassword) {
        showError('confirmPasswordError', 'Please confirm your password');
        isValid = false;
    } else if (password !== confirmPassword) {
        showError('confirmPasswordError', 'Passwords do not match');
        isValid = false;
    }
    
    // Gender validation
    if (!gender) {
        showError('genderError', 'Please select your gender');
        isValid = false;
    }
    
    // Terms validation
    if (!terms) {
        showError('termsError', 'You must agree to the terms and conditions');
        isValid = false;
    }
    
    // If all validations pass
    if (isValid) {
        // Store user data (simulated - in real app would send to backend)
        const userData = {
            email: email,
            username: username,
            firstName: firstName,
            lastName: lastName,
            fullName: `${firstName} ${lastName}`,
            gender: gender
        };
        
        // Store user data for login simulation
        localStorage.setItem('userData', JSON.stringify(userData));
        
        // Simulate successful registration
        alert(`Registration successful! Welcome, ${firstName}!`);
        
        // Redirect to login page
        window.location.href = 'login.html';
    }
    
    return false;
}

// ===================================
// Login Form Validation
// ===================================

function validateLoginForm(event) {
    event.preventDefault();
    
    // Clear previous error messages
    clearErrors();
    
    let isValid = true;
    
    // Get form values
    const username = document.getElementById('loginUsername').value.trim();
    const password = document.getElementById('loginPassword').value;
    
    // Username validation
    if (!username) {
        showError('loginUsernameError', 'Username is required');
        isValid = false;
    } else if (username.length < 3) {
        showError('loginUsernameError', 'Username must be at least 3 characters');
        isValid = false;
    }
    
    // Password validation
    if (!password) {
        showError('loginPasswordError', 'Password is required');
        isValid = false;
    }
    
    // If all validations pass
    if (isValid) {
        // Simulate successful login
        alert('Login successful! Redirecting to dashboard...');
        
        // Get user data from registration
        const userData = JSON.parse(localStorage.getItem('userData'));
        
        if (userData && userData.username === username) {
            // User exists, proceed to dashboard
            window.location.href = 'dashboard.html';
        } else {
            // For demo purposes, create user data
            const newUserData = {
                username: username,
                email: username + '@example.com', // Default email for demo
                fullName: username.charAt(0).toUpperCase() + username.slice(1)
            };
            
            localStorage.setItem('userData', JSON.stringify(newUserData));
            window.location.href = 'dashboard.html';
        }
    }
    
    return false;
}

// ===================================
// Helper Functions
// ===================================

function showError(elementId, message) {
    const errorElement = document.getElementById(elementId);
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.classList.add('show');
    }
}

function clearErrors() {
    const errorMessages = document.querySelectorAll('.error-message');
    errorMessages.forEach(error => {
        error.textContent = '';
        error.classList.remove('show');
    });
}

// ===================================
// Dashboard Functions
// ===================================

function handleMedCheck(checkbox) {
    const medItem = checkbox.closest('.medication-item');
    
    if (checkbox.checked) {
        medItem.style.opacity = '0.7';
        // Show confirmation message
        showNotification('Medication marked as taken!', 'success');
    } else {
        medItem.style.opacity = '1';
    }
}

function handleLogout() {
    const confirmLogout = confirm('Are you sure you want to logout?');
    
    if (confirmLogout) {
        // Clear any stored user data (simulated)
        localStorage.removeItem('userData'); // Clear user data on logout
        alert('You have been logged out successfully!');
        
        // Redirect to home page
        window.location.href = 'index.html';
    }
}

function showNotification(message, type) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 25px;
        background: ${type === 'success' ? '#d4edda' : '#f8d7da'};
        color: ${type === 'success' ? '#155724' : '#721c24'};
        border-radius: 8px;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
        z-index: 10000;
        font-weight: 600;
        animation: slideIn 0.3s ease-out;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // Remove notification after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-in';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// ===================================
// Smooth Scrolling for Anchor Links
// ===================================

document.addEventListener('DOMContentLoaded', function() {
    // Smooth scroll for anchor links
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            
            if (targetId !== '#' && targetId !== '') {
                e.preventDefault();
                const targetElement = document.querySelector(targetId);
                
                if (targetElement) {
                    targetElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
    
    // Add animation classes on scroll (optional enhancement)
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInUp 0.6s ease-out';
                entry.target.style.opacity = '1';
            }
        });
    }, observerOptions);
    
    // Observe feature cards and step cards
    const cards = document.querySelectorAll('.feature-card, .step-card');
    cards.forEach(card => {
        card.style.opacity = '0';
        observer.observe(card);
    });
});

// ===================================
// CSS Animations (Add to styles.css or use inline)
// ===================================

// Add these keyframes to your CSS file:
/*
@keyframes fadeInUp {
    from {
        opacity: 0;
        transform: translateY(30px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

@keyframes slideIn {
    from {
        transform: translateX(400px);
        opacity: 0;
    }
    to {
        transform: translateX(0);
        opacity: 1;
    }
}

@keyframes slideOut {
    from {
        transform: translateX(0);
        opacity: 1;
    }
    to {
        transform: translateX(400px);
        opacity: 0;
    }
}
*/

// ===================================
// Real-time Input Validation (Optional Enhancement)
// ===================================

// Add real-time validation feedback as user types
document.addEventListener('DOMContentLoaded', function() {
    const emailInputs = document.querySelectorAll('input[type="email"]');
    const passwordInputs = document.querySelectorAll('input[type="password"]');
    
    emailInputs.forEach(input => {
        input.addEventListener('blur', function() {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (this.value && !emailRegex.test(this.value)) {
                this.style.borderColor = '#e74c3c';
            } else {
                this.style.borderColor = '#e0e0e0';
            }
        });
    });
    
    passwordInputs.forEach(input => {
        input.addEventListener('input', function() {
            if (this.id === 'password' && this.value.length > 0) {
                if (this.value.length < 8) {
                    this.style.borderColor = '#e74c3c';
                } else {
                    this.style.borderColor = '#28a745';
                }
            }
        });
    });
});

// ===================================
// Mobile Menu Toggle (if needed)
// ===================================

function toggleMobileMenu() {
    const navLinks = document.querySelector('.nav-links');
    if (navLinks) {
        navLinks.classList.toggle('active');
    }
}

// ===================================
// Form Input Animation (Optional)
// ===================================

document.addEventListener('DOMContentLoaded', function() {
    const inputs = document.querySelectorAll('.form-group input, .form-group select');
    
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.classList.add('focused');
        });
        
        input.addEventListener('blur', function() {
            if (!this.value) {
                this.parentElement.classList.remove('focused');
            }
        });
    });
});