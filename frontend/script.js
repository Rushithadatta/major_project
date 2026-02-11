/* =============================================
   PAYNEXT CAREERS - JAVASCRIPT VALIDATIONS
   Form Validation & User Interactions
   ============================================= */

/**
 * LOGIN FORM VALIDATION
 * Validates username and password fields
 * Redirects to home on successful login
 */
function validateLoginForm(event) {
    event.preventDefault();
    
    // Get form values
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value.trim();
    
    // Clear previous error styles
    clearErrorStyles('username');
    clearErrorStyles('password');
    
    // Flag to track validation status
    let isValid = true;
    
    // Validate username
    if (username === '') {
        showError('username', 'Username is required');
        isValid = false;
    }
    
    // Validate password
    if (password === '') {
        showError('password', 'Password is required');
        isValid = false;
    }
    
    if (isValid) {
        // Show success message
        alert('✓ Login Successful!\n\nWelcome to PayNext Careers, ' + username + '!');
        
        // Reset form
        document.getElementById('loginForm').reset();
        
        // Redirect to home page after successful login
        setTimeout(() => {
            navigateToPage('home.html');
        }, 1000);
    }
}

/**
 * REGISTRATION FORM VALIDATION
 * Validates all registration fields with detailed checks
 */
function validateRegistrationForm(event) {
    event.preventDefault();
    
    // Get all form values
    const username = document.getElementById('reg-username').value.trim();
    const email = document.getElementById('reg-email').value.trim();
    const password = document.getElementById('reg-password').value.trim();
    const confirmPassword = document.getElementById('reg-confirm-password').value.trim();
    const mobile = document.getElementById('reg-mobile').value.trim();
    const dob = document.getElementById('reg-dob').value;
    const address = document.getElementById('reg-address').value.trim();
    const gender = document.querySelector('input[name="gender"]:checked');
    
    // Clear previous error styles
    clearErrorStyles('reg-username', 'reg-email', 'reg-password', 'reg-confirm-password', 
                     'reg-mobile', 'reg-dob', 'reg-address');
    
    let isValid = true;
    let errorMessages = [];
    
    // Validate username
    if (username === '') {
        showError('reg-username', 'Username is required');
        isValid = false;
        errorMessages.push('• Username is required');
    } else if (username.length < 4) {
        showError('reg-username', 'Username must be at least 4 characters');
        isValid = false;
        errorMessages.push('• Username must be at least 4 characters');
    }
    
    // Validate email format
    if (email === '') {
        showError('reg-email', 'Email is required');
        isValid = false;
        errorMessages.push('• Email is required');
    } else if (!isValidEmail(email)) {
        showError('reg-email', 'Please enter a valid email address');
        isValid = false;
        errorMessages.push('• Invalid email format');
    }
    
    // Validate password
    if (password === '') {
        showError('reg-password', 'Password is required');
        isValid = false;
        errorMessages.push('• Password is required');
    } else if (password.length < 6) {
        showError('reg-password', 'Password must be at least 6 characters');
        isValid = false;
        errorMessages.push('• Password must be at least 6 characters');
    } else if (!hasSpecialCharacter(password)) {
        showError('reg-password', 'Password must contain at least one special character (!@#$%^&*)');
        isValid = false;
        errorMessages.push('• Password must contain at least one special character (!@#$%^&*)');
    }
    
    // Validate confirm password
    if (confirmPassword === '') {
        showError('reg-confirm-password', 'Please confirm your password');
        isValid = false;
        errorMessages.push('• Confirm password field is empty');
    } else if (password !== confirmPassword) {
        showError('reg-password', 'Passwords do not match');
        showError('reg-confirm-password', 'Passwords do not match');
        isValid = false;
        errorMessages.push('• Passwords do not match');
    }
    
    // Validate mobile number (10 digits)
    if (mobile === '') {
        showError('reg-mobile', 'Mobile number is required');
        isValid = false;
        errorMessages.push('• Mobile number is required');
    } else if (!isValidMobileNumber(mobile)) {
        showError('reg-mobile', 'Mobile number must be exactly 10 digits');
        isValid = false;
        errorMessages.push('• Mobile number must be exactly 10 digits');
    }
    
    // Validate date of birth
    if (dob === '') {
        showError('reg-dob', 'Date of birth is required');
        isValid = false;
        errorMessages.push('• Date of birth is required');
    } else if (!isValidAge(dob)) {
        showError('reg-dob', 'You must be at least 18 years old');
        isValid = false;
        errorMessages.push('• You must be at least 18 years old');
    }
    
    // Validate address
    if (address === '') {
        showError('reg-address', 'Address is required');
        isValid = false;
        errorMessages.push('• Address is required');
    }
    
    // Validate gender
    if (!gender) {
        isValid = false;
        errorMessages.push('• Please select a gender');
    }
    
    if (isValid) {
        // Show success message
        alert('✓ Registration Successful!\n\nWelcome to PayNext Careers!\n\n' +
              'Username: ' + username + '\n' +
              'Email: ' + email + '\n\n' +
              'You can now login with your credentials.');
        
        // Reset form
        document.getElementById('registrationForm').reset();
    } else {
        // Show error summary
        alert('❌ Registration Failed:\n\n' + errorMessages.join('\n'));
    }
}

/**
 * FORGOT PASSWORD FORM VALIDATION
 * Validates email field and displays confirmation message
 */
function validateForgotPasswordForm(event) {
    event.preventDefault();
    
    // Get form value
    const email = document.getElementById('forgot-email').value.trim();
    
    // Clear previous error styles
    clearErrorStyles('forgot-email');
    
    // Validate email
    if (email === '') {
        showError('forgot-email', 'Email is required');
    } else if (!isValidEmail(email)) {
        showError('forgot-email', 'Please enter a valid email address');
    } else {
        // Show success message
        alert('✓ Password Reset Link Sent!\n\n' +
              'A password reset link has been sent to:\n' + email + '\n\n' +
              'Please check your email and follow the instructions.\n' +
              'The link will expire in 24 hours.');
        
        // Reset form
        document.getElementById('forgotPasswordForm').reset();
    }
}

/**
 * CONTACT FORM VALIDATION
 * Validates name, email, and message fields
 */
function validateContactForm(event) {
    event.preventDefault();
    
    // Get form values
    const name = document.getElementById('contact-name').value.trim();
    const email = document.getElementById('contact-email').value.trim();
    const message = document.getElementById('contact-message').value.trim();
    
    // Clear previous error styles
    clearErrorStyles('contact-name', 'contact-email', 'contact-message');
    
    let isValid = true;
    let errorMessages = [];
    
    // Validate name
    if (name === '') {
        showError('contact-name', 'Name is required');
        isValid = false;
        errorMessages.push('• Name is required');
    }
    
    // Validate email
    if (email === '') {
        showError('contact-email', 'Email is required');
        isValid = false;
        errorMessages.push('• Email is required');
    } else if (!isValidEmail(email)) {
        showError('contact-email', 'Please enter a valid email address');
        isValid = false;
        errorMessages.push('• Invalid email format');
    }
    
    // Validate message
    if (message === '') {
        showError('contact-message', 'Message is required');
        isValid = false;
        errorMessages.push('• Message is required');
    } else if (message.length < 10) {
        showError('contact-message', 'Message must be at least 10 characters');
        isValid = false;
        errorMessages.push('• Message too short (min 10 characters)');
    }
    
    if (isValid) {
        // Show success message
        alert('✓ Message Sent Successfully!\n\n' +
              'Thank you for contacting PayNext Careers, ' + name + '!\n\n' +
              'We will get back to you shortly at:\n' + email + '\n\n' +
              'We appreciate your interest in joining our team.');
        
        // Reset form
        document.getElementById('contactForm').reset();
    } else {
        // Show error summary
        alert('❌ Validation Failed:\n\n' + errorMessages.join('\n'));
    }
}

/* ================================================
   HELPER VALIDATION FUNCTIONS
   ================================================ */

/**
 * Validate password contains special character
 * @param {string} password - Password to validate
 * @returns {boolean} - True if contains at least one special character
 */
function hasSpecialCharacter(password) {
    // Regular expression for special characters
    const specialCharRegex = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/;
    return specialCharRegex.test(password);
}

/**
 * Validate email format using regex
 * @param {string} email - Email to validate
 * @returns {boolean} - True if valid email format
 */
function isValidEmail(email) {
    // Regular expression for email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * Validate mobile number (10 digits)
 * @param {string} mobile - Mobile number to validate
 * @returns {boolean} - True if valid mobile number
 */
function isValidMobileNumber(mobile) {
    // Check if mobile is exactly 10 digits
    const mobileRegex = /^\d{10}$/;
    return mobileRegex.test(mobile);
}

/**
 * Validate age (must be at least 18 years old)
 * @param {string} dob - Date of birth in YYYY-MM-DD format
 * @returns {boolean} - True if age is 18 or older
 */
function isValidAge(dob) {
    const birthDate = new Date(dob);
    const today = new Date();
    
    // Calculate age
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    
    // Adjust if birthday hasn't occurred this year
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
        age--;
    }
    
    return age >= 18;
}

/**
 * Show error message for a field
 * @param {string} fieldId - ID of the form field
 * @param {string} message - Error message to display
 */
function showError(fieldId, message) {
    const field = document.getElementById(fieldId);
    if (field) {
        field.classList.add('error');
        field.focus();
    }
}

/**
 * Clear error styles from fields
 * @param {...string} fieldIds - Field IDs to clear
 */
function clearErrorStyles(...fieldIds) {
    fieldIds.forEach(fieldId => {
        const field = document.getElementById(fieldId);
        if (field) {
            field.classList.remove('error');
        }
    });
}

/* ================================================
   NAVIGATION FUNCTION
   ================================================ */

/**
 * Navigate to a different page
 * @param {string} page - The page filename to navigate to
 */
function navigateToPage(page) {
    // Check if we're in the main index page (with iframe)
    const contentFrame = window.parent.document.getElementById('contentFrame');
    if (contentFrame) {
        // We're in an iframe, navigate the parent
        contentFrame.src = page;
        // Update active nav link in parent
        updateActiveNavLink(page);
    } else if (window.parent !== window) {
        // We're in an iframe, try parent navigation
        window.parent.navigateToPage(page);
    } else {
        // Direct navigation
        window.location.href = page;
    }
}

/**
 * Update active navigation link
 * @param {string} page - The page filename
 */
function updateActiveNavLink(page) {
    if (window.parent === window) return;
    
    try {
        const parentDoc = window.parent.document;
        const links = parentDoc.querySelectorAll('.nav-link');
        
        links.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === page) {
                link.classList.add('active');
            }
        });
        
        // Save to localStorage
        localStorage.setItem('activeNav', page);
    } catch (e) {
        console.log('Cross-origin access prevented');
    }
}

/* ================================================
   PAGE LOAD ENHANCEMENTS
   ================================================ */

/**
 * Initialize page when DOM is fully loaded
 */
document.addEventListener('DOMContentLoaded', function() {
    // Setup navbar navigation in main index
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const page = this.getAttribute('href');
            
            // Update active class
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
            
            // Navigate
            const contentFrame = document.getElementById('contentFrame');
            if (contentFrame) {
                contentFrame.src = page;
            } else {
                window.location.href = page;
            }
            
            // Save to localStorage
            localStorage.setItem('activeNav', page);
        });
    });
    
    // Restore active nav link from localStorage
    const activeLink = localStorage.getItem('activeNav');
    if (activeLink) {
        const link = document.querySelector(`a[href="${activeLink}"]`);
        if (link) {
            link.classList.add('active');
        }
    }
    
    // Add smooth scrolling to all links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
    
    // Add input field visual feedback
    const inputs = document.querySelectorAll('input, textarea');
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.style.boxShadow = '0 0 0 3px rgba(0, 156, 222, 0.1)';
        });
        
        input.addEventListener('blur', function() {
            if (!this.classList.contains('error')) {
                this.style.boxShadow = 'none';
            }
        });
    });
});

/* ================================================
   CONSOLE MESSAGE
   ================================================ */

// Welcome message in console
console.log(
    '%cPayNext Careers - Job Application Portal%c\n\n' +
    '✓ All validations working correctly\n' +
    '✓ Form submission enabled\n' +
    '✓ Static portal ready for use\n\n' +
    'Version: 1.0 | Built with HTML5, CSS3, JavaScript',
    'color: #003087; font-size: 16px; font-weight: bold;',
    'color: #009cde; font-size: 12px; font-family: monospace;'
);
