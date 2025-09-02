const formContainer = document.getElementById('formContainer');
const showSignUp = document.getElementById('showSignUp');
const showSignIn = document.getElementById('showSignIn');
const signUpForm = document.getElementById('signUpForm');
const signInForm = document.getElementById('signInForm');
const termsCheckbox = document.getElementById('termsCheckbox');

let isAnimating = false;

// Toggle between sign in and sign up forms
showSignUp.addEventListener('click', (e) => {
    e.preventDefault();
    if (isAnimating) return;
    switchToSignUp();
});

showSignIn.addEventListener('click', (e) => {
    e.preventDefault();
    if (isAnimating) return;
    switchToSignIn();
});

function switchToSignUp() {
    isAnimating = true;
    
    // Remove any existing animation classes
    formContainer.classList.remove('animate-to-signin');
    
    // Add animation class for sign up
    formContainer.classList.add('animate-to-signup');
    
    // Reset the sign-in form when switching to sign-up
    setTimeout(() => {
        resetForm(signInForm);
        isAnimating = false;
    }, 700);
}

function switchToSignIn() {
    isAnimating = true;
    
    // Remove any existing animation classes
    formContainer.classList.remove('animate-to-signup');
    
    // Add animation class for sign in
    formContainer.classList.add('animate-to-signin');
    
    // Reset the sign-up form when switching to sign-in
    setTimeout(() => {
        resetForm(signUpForm);
        isAnimating = false;
    }, 700);
}

// Function to reset form fields
function resetForm(form) {
    const inputs = form.querySelectorAll('input');
    inputs.forEach(input => {
        input.value = '';
        // Trigger the label animation to reset
        if (input.type !== 'checkbox') {
            input.blur();
        } else {
            input.checked = false;
        }
    });
}

// Handle sign up form submission
signUpForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Check if terms are agreed to
    if (!termsCheckbox.checked) {
        alert('Please agree to the terms and conditions');
        return;
    }
    
    // Switch to sign in form after successful sign up
    if (!isAnimating) {
        setTimeout(() => {
            switchToSignIn();
        }, 700);
    }
});

signInForm.addEventListener('submit', (e) => {
    e.preventDefault();
    // Reset the sign-in form after submission
    resetForm(signInForm);
});