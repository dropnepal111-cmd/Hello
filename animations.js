// Animations using Intersection Observer

document.addEventListener('DOMContentLoaded', function() {
    // Intersection Observer configuration
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    // Create observer
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Optionally unobserve after animation
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe all sections
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        section.classList.add('fade-in');
        observer.observe(section);
    });
    
    // Observe feature cards with stagger
    const featureCards = document.querySelectorAll('.feature-card');
    featureCards.forEach((card, index) => {
        card.classList.add('fade-in');
        card.style.transitionDelay = `${index * 0.1}s`;
        observer.observe(card);
    });
    
    // Observe pain points and solutions with stagger
    const painPoints = document.querySelectorAll('.pain-point');
    painPoints.forEach((point, index) => {
        point.classList.add('fade-in');
        point.style.transitionDelay = `${index * 0.1}s`;
        observer.observe(point);
    });
    
    const solutions = document.querySelectorAll('.solution');
    solutions.forEach((solution, index) => {
        solution.classList.add('fade-in');
        solution.style.transitionDelay = `${index * 0.1}s`;
        observer.observe(solution);
    });
    
    // Counter animation for dashboard number
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    const sidebarNumber = document.querySelector('.sidebar-number');
    if (sidebarNumber) {
        counterObserver.observe(sidebarNumber);
    }
});

// Counter animation function
function animateCounter(element) {
    const target = parseInt(element.textContent.replace(/,/g, ''));
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;
    
    const timer = setInterval(() => {
        current += step;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        element.textContent = Math.floor(current).toLocaleString();
    }, 16);
}
