// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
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

// Form submission handling
document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Welcome back! You have successfully logged in.');
    window.location.href = '#home';
});

document.getElementById('reportForm').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Thank you for submitting your report! We will review it shortly.');
    this.reset();
});

document.getElementById('profileForm').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Your profile has been updated successfully!');
});

// Observer for animations on scroll
const observerOptions = {
    threshold: 0.5
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 1s ease-out forwards';
        }
    });
}, observerOptions);

document.querySelectorAll('.feature-card, .stat-card, .report-item').forEach(el => {
    observer.observe(el);
});







