document.addEventListener('DOMContentLoaded', function() {
    // Tab switching functionality
    const tabBtns = document.querySelectorAll('.tab-btn');
    const forms = document.querySelectorAll('.form');
    
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all tabs and forms
            tabBtns.forEach(b => b.classList.remove('active'));
            forms.forEach(f => f.classList.remove('active'));
            
            // Add active class to clicked tab and corresponding form
            btn.classList.add('active');
            const formId = btn.getAttribute('data-tab') + '-form';
            document.getElementById(formId).classList.add('active');
        });
    });
    
    // Show/hide password functionality
    const showPasswordCheckbox = document.getElementById('show-password');
    const loginPassword = document.getElementById('login-password');
    
    if (showPasswordCheckbox && loginPassword) {
        showPasswordCheckbox.addEventListener('change', function() {
            loginPassword.type = this.checked ? 'text' : 'password';
        });
    }
    
    // Login form submission
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = document.getElementById('login-email').value;
            const password = document.getElementById('login-password').value;
            const rememberMe = document.getElementById('remember-me').checked;
            
            // Here you would typically send this data to your server
            console.log('Login attempt:', { email, password, rememberMe });
            
            // For demo purposes, show success message
            alert('Login successful!');
            
            // If remember me is checked, you could store the email in localStorage
            if (rememberMe) {
                localStorage.setItem('rememberedEmail', email);
            } else {
                localStorage.removeItem('rememberedEmail');
            }
        });
        
        // Check if there's a remembered email and pre-fill it
        const rememberedEmail = localStorage.getItem('rememberedEmail');
        if (rememberedEmail) {
            document.getElementById('login-email').value = rememberedEmail;
            document.getElementById('remember-me').checked = true;
        }
    }
    
    // Sign up form submission
    const signupForm = document.getElementById('signup-form');
    if (signupForm) {
        signupForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('signup-name').value;
            const email = document.getElementById('signup-email').value;
            const password = document.getElementById('signup-password').value;
            const confirmPassword = document.getElementById('signup-confirm-password').value;
            
            // Basic validation
            if (password !== confirmPassword) {
                alert('Passwords do not match!');
                return;
            }
            
            // Here you would typically send this data to your server
            console.log('Signup attempt:', { name, email, password });
            
            // For demo purposes, show success message and switch to login tab
            alert('Account created successfully! Please log in.');
            
            // Clear the form
            signupForm.reset();
            
            // Switch to login tab
            document.querySelector('[data-tab="login"]').click();
        });
    }
    
    // Social login buttons (these would typically redirect to OAuth providers)
    const socialButtons = document.querySelectorAll('.social-btn');
    socialButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const provider = this.classList.contains('google') ? 'Google' : 
                            this.classList.contains('facebook') ? 'Facebook' : 'Apple';
            
            alert(`${provider} login would happen here.`);
        });
    });
    
    // Forgot password link
    const forgotPasswordLink = document.querySelector('.forgot-password');
    if (forgotPasswordLink) {
        forgotPasswordLink.addEventListener('click', function(e) {
            e.preventDefault();
            
            const email = document.getElementById('login-email').value;
            if (!email) {
                alert('Please enter your email address first.');
                return;
            }
            
            // Here you would typically send a password reset email
            alert(`Password reset link would be sent to ${email}`);
        });
    }
});

