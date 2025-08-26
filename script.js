document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    const rememberMeCheckbox = document.getElementById('rememberMe');

    // Check if there are saved credentials
    checkSavedCredentials();

    // Handle form submission
    loginForm.addEventListener('submit', function(event) {
        event.preventDefault();
        
        const username = usernameInput.value.trim();
        const password = passwordInput.value.trim();
        const rememberMe = rememberMeCheckbox.checked;
        
        // In a real application, you would validate credentials with a server
        // This is just a demonstration
        if (username && password) {
            // Save credentials if "Remember Me" is checked
            if (rememberMe) {
                saveCredentials(username, password);
            } else {
                clearSavedCredentials();
            }
            
            // Simulate successful login
            alert('Login successful!');
            
            // In a real application, you would redirect to a dashboard or home page
            // window.location.href = 'dashboard.html';
        } else {
            alert('Please enter both username and password');
        }
    });

    // Function to save credentials
    function saveCredentials(username, password) {
        // Using localStorage to store credentials
        // Note: In a real application, you should NEVER store passwords in localStorage
        // This is just for demonstration purposes
        localStorage.setItem('rememberedUser', username);
        
        // Instead of storing the actual password, you would typically store a token or session ID
        // For this demo, we'll store a flag indicating the user wants to be remembered
        localStorage.setItem('rememberMe', 'true');
    }

    // Function to check for saved credentials
    function checkSavedCredentials() {
        const rememberedUser = localStorage.getItem('rememberedUser');
        const rememberMe = localStorage.getItem('rememberMe');
        
        if (rememberedUser && rememberMe === 'true') {
            usernameInput.value = rememberedUser;
            rememberMeCheckbox.checked = true;
            
            // Focus on password field for better UX
            passwordInput.focus();
        }
    }

    // Function to clear saved credentials
    function clearSavedCredentials() {
        localStorage.removeItem('rememberedUser');
        localStorage.removeItem('rememberMe');
    }
});

