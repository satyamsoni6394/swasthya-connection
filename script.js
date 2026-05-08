document.addEventListener('DOMContentLoaded', () => {

    // 1. Navigation Bar Functionality (Mobile Menu)
    const menuToggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('.navbar nav');

    if (menuToggle && nav) {
        menuToggle.addEventListener('click', () => {
            nav.classList.toggle('active');
        });
    }

    // Close the menu when a link is clicked
    document.querySelectorAll('.navbar nav ul li a').forEach(link => {
        link.addEventListener('click', () => {
            if (nav && nav.classList.contains('active')) {
                nav.classList.remove('active');
            }
        });
    });

    // 5. Book Appointment Form Validation
    const appointmentForm = document.getElementById('appointmentForm');
    if (appointmentForm) {
        appointmentForm.addEventListener('submit', (event) => {
            event.preventDefault();

            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const phone = document.getElementById('phone').value;
            const date = document.getElementById('date').value;
            const time = document.getElementById('time').value;
            const reason = document.getElementById('reason').value;

            if (name === '' || email === '' || phone === '' || date === '' || time === '' || reason === '') {
                alert('Please fill out all fields.');
                return;
            }
            if (!validateEmail(email)) {
                alert('Please enter a valid email address.');
                return;
            }

            console.log('Appointment Submitted:', { name, email, phone, date, time, reason });
            alert('Your appointment request has been submitted successfully!');
            appointmentForm.reset();
        });
    }

    // 6. Contact Us Form Validation
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (event) => {
            event.preventDefault();

            const contactName = document.getElementById('contactName').value;
            const contactEmail = document.getElementById('contactEmail').value;
            const contactMessage = document.getElementById('contactMessage').value;

            if (contactName === '' || contactEmail === '' || contactMessage === '') {
                alert('Please fill out all fields.');
                return;
            }
            if (!validateEmail(contactEmail)) {
                alert('Please enter a valid email address.');
                return;
            }

            console.log('Contact Message Submitted:', { contactName, contactEmail, contactMessage });
            alert('Your message has been sent successfully!');
            contactForm.reset();
        });
    }

    // Login Form Validation (from the new code)
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', (event) => {
            event.preventDefault();

            const loginEmail = document.getElementById('loginEmail').value;
            const loginPassword = document.getElementById('loginPassword').value;

            if (loginEmail === '' || loginPassword === '') {
                alert('Please enter your email and password.');
                return;
            }
            if (!validateEmail(loginEmail)) {
                alert('Please enter a valid email address.');
                return;
            }

            console.log('Login Attempt:', { email: loginEmail, password: loginPassword });
            alert('Login attempt successful! (Note: This is a demo. No real login occurred.)');
        });
    }

    // Sign Up Form Validation (from the new code)
    const signupForm = document.getElementById('signupForm');
    if (signupForm) {
        signupForm.addEventListener('submit', (event) => {
            event.preventDefault();

            const signupName = document.getElementById('signupName').value;
            const signupEmail = document.getElementById('signupEmail').value;
            const signupPassword = document.getElementById('signupPassword').value;

            if (signupName === '' || signupEmail === '' || signupPassword === '') {
                alert('Please fill out all fields to sign up.');
                return;
            }
            if (!validateEmail(signupEmail)) {
                alert('Please enter a valid email address.');
                return;
            }
            if (signupPassword.length < 6) {
                alert('Password must be at least 6 characters long.');
                return;
            }

            console.log('Sign Up Attempt:', { name: signupName, email: signupEmail, password: signupPassword });
            alert('Sign Up successful! (Note: This is a demo. No real account was created.)');
            signupForm.reset();
        });
    }

    // Email validation helper function
    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(String(email).toLowerCase());
    }
});