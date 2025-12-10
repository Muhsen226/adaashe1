// ADAASHE JavaScript Functions

// Toggle sidebar on mobile
function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    if (sidebar) {
        sidebar.classList.toggle('show');
    }
}

// Close sidebar when clicking outside
document.addEventListener('click', function(event) {
    const sidebar = document.getElementById('sidebar');
    const toggleButton = document.querySelector('[data-bs-toggle="offcanvas"]');
    
    if (sidebar && sidebar.classList.contains('show') && 
        !sidebar.contains(event.target) && 
        !toggleButton.contains(event.target)) {
        sidebar.classList.remove('show');
    }
});

// Form validation for registration
function validateRegistrationForm() {
    const email = document.getElementById('email').value;
    const name = document.getElementById('name').value;
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    
    // Clear previous errors
    clearErrors();
    
    let isValid = true;
    
    // Email validation
    if (!email || !validateEmail(email)) {
        showError('email', 'Please enter a valid email address');
        isValid = false;
    }
    
    // Name validation
    if (!name) {
        showError('name', 'Please enter your full name');
        isValid = false;
    }
    
    // Password validation
    if (!password || password.length < 6) {
        showError('password', 'Password must be at least 6 characters');
        isValid = false;
    }
    
    // Confirm password validation
    if (password !== confirmPassword) {
        showError('confirmPassword', 'Passwords do not match');
        isValid = false;
    }
    
    return isValid;
}

// Form validation for login
function validateLoginForm() {
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    // Clear previous errors
    clearErrors();
    
    let isValid = true;
    
    // Email validation
    if (!email || !validateEmail(email)) {
        showError('loginEmail', 'Please enter a valid email address');
        isValid = false;
    }
    
    // Password validation
    if (!password) {
        showError('loginPassword', 'Please enter your password');
        isValid = false;
    }
    
    return isValid;
}

// Email validation helper
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Show error message
function showError(fieldId, message) {
    const field = document.getElementById(fieldId);
    const errorDiv = document.createElement('div');
    errorDiv.className = 'text-danger mt-1';
    errorDiv.id = fieldId + 'Error';
    errorDiv.textContent = message;
    
    // Insert error after the field
    field.parentNode.insertBefore(errorDiv, field.nextSibling);
    
    // Add error class to field
    field.classList.add('is-invalid');
}

// Show general login error
function showErrorForLogin(message) {
    // Remove any existing login errors
    const existingError = document.getElementById('loginError');
    if (existingError) {
        existingError.remove();
    }
    
    const generalError = document.createElement('div');
    generalError.className = 'alert alert-danger mt-3';
    generalError.textContent = message;
    generalError.id = 'loginError';
    
    // Insert error at the top of the form
    const form = document.getElementById('loginForm');
    form.insertBefore(generalError, form.firstChild);
}

// Clear all errors
function clearErrors() {
    // Remove all error messages
    const errors = document.querySelectorAll('.text-danger');
    errors.forEach(error => error.remove());
    
    // Remove error classes from fields
    const invalidFields = document.querySelectorAll('.is-invalid');
    invalidFields.forEach(field => field.classList.remove('is-invalid'));
}

// Language switching
function switchLanguage(language) {
    // This would typically make an API call or update content dynamically
    console.log('Switching to language:', language);
    
    // For demo purposes, we'll just log it
    // In a real app, you would load translated content
    alert(`Language switched to ${language}`);
}

// Initialize tooltips
document.addEventListener('DOMContentLoaded', function() {
    // Enable Bootstrap tooltips
    var tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    var tooltipList = tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });
    
    // Set up form submission handlers
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault(); // Always prevent default form submission
            
            if (validateRegistrationForm()) {
                // Get form values
                const name = document.getElementById('name').value;
                const email = document.getElementById('email').value;
                const password = document.getElementById('password').value;
                const language = document.getElementById('language').value;
                
                // Store user data in localStorage for demo purposes
                const userData = {
                    name: name,
                    email: email,
                    language: language
                };
                
                // Save to localStorage
                localStorage.setItem('adaasheUser', JSON.stringify(userData));
                
                // Show success message
                alert('Account created successfully! You can now login.');
                
                // Redirect to login page
                window.location.href = 'login.html';
            }
        });
    }
    
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault(); // Always prevent default form submission
            
            if (validateLoginForm()) {
                // Get form values
                const email = document.getElementById('loginEmail').value;
                const password = document.getElementById('loginPassword').value;
                
                // Check if user is admin
                if (email === 'admin@adaashe.com' && password === 'adminpass123') {
                    // Redirect to admin dashboard
                    window.location.href = 'admin.html';
                } 
                // Check if user is a registered user
                else if (localStorage.getItem('adaasheUser')) {
                    const userData = JSON.parse(localStorage.getItem('adaasheUser'));
                    if (email === userData.email) {
                        // Redirect to user dashboard
                        window.location.href = 'dashboard.html';
                    } else {
                        // Show general error for invalid credentials
                        showErrorForLogin('Invalid email or password. Please try again.');
                    }
                }
                // Check for default user
                else if (email === 'user@example.com' && password === 'password123') {
                    // Redirect to user dashboard
                    window.location.href = 'dashboard.html';
                } else {
                    // Show general error for invalid credentials
                    showErrorForLogin('Invalid email or password. Please try again.');
                }
            }
        });
    }
    
    // Handle logout
    document.querySelectorAll('[href="index.html"]').forEach(button => {
        button.addEventListener('click', function(e) {
            // Check if this is a logout button
            if (this.textContent.includes('Logout') || this.textContent.includes('Sign out')) {
                e.preventDefault();
                // Clear user data
                localStorage.removeItem('adaasheUser');
                // Redirect to home page
                window.location.href = 'index.html';
            }
        });
    });
});

// Simulate loading data for dashboard
function loadDashboardData() {
    // This would typically fetch data from an API
    console.log('Loading dashboard data...');
    
    // Simulate updating wallet balance
    document.getElementById('walletBalance').textContent = '₦25,500';
    document.getElementById('totalContributions').textContent = '₦120,000';
    document.getElementById('totalPayouts').textContent = '₦95,000';
    
    // Simulate updating admin stats
    if (document.getElementById('totalUsers')) {
        document.getElementById('totalUsers').textContent = '1,248';
        document.getElementById('totalAgents').textContent = '32';
        document.getElementById('activeGroups').textContent = '42';
        document.getElementById('systemBalance').textContent = '₦2,450,000';
    }
}