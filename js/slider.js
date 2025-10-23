let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
const totalSlides = slides.length;
let isAnimating = false;

function goToSlide(index) {
    if (isAnimating || index === currentSlide) return;
    if (index < 0 || index >= totalSlides) return;

    isAnimating = true;

    // Remove active class from current slide
    slides[currentSlide].classList.remove('active');
    
    // Update current slide
    currentSlide = index;
    
    // Add active class to new slide
    slides[currentSlide].classList.add('active');

    // Position all slides
    slides.forEach((slide, i) => {
        if (i < currentSlide) {
            slide.style.transform = 'translateY(-100%)';
        } else if (i > currentSlide) {
            slide.style.transform = 'translateY(100%)';
        } else {
            slide.style.transform = 'translateY(0)';
        }
    });

    setTimeout(() => {
        isAnimating = false;
    }, 800);
}

// Scroll navigation with debouncing
let scrollTimeout;
document.addEventListener('wheel', (e) => {
    if (isAnimating) return;
    
    clearTimeout(scrollTimeout);
    scrollTimeout = setTimeout(() => {
        if (e.deltaY > 0) {
            // Scroll down
            goToSlide(currentSlide + 1);
        } else {
            // Scroll up
            goToSlide(currentSlide - 1);
        }
    }, 50);
}, { passive: true });

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
        goToSlide(currentSlide - 1);
    } else if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
        goToSlide(currentSlide + 1);
    }
});

// Touch navigation
let touchStartY = 0;
let touchEndY = 0;

document.addEventListener('touchstart', (e) => {
    touchStartY = e.changedTouches[0].screenY;
}, { passive: true });

document.addEventListener('touchend', (e) => {
    touchEndY = e.changedTouches[0].screenY;
    
    // Swipe up (go to next slide)
    if (touchStartY - touchEndY > 50) {
        goToSlide(currentSlide + 1);
    } 
    // Swipe down (go to previous slide)
    else if (touchEndY - touchStartY > 50) {
        goToSlide(currentSlide - 1);
    }
}, { passive: true });

// Initialize slides positioning
document.addEventListener('DOMContentLoaded', () => {
    slides.forEach((slide, i) => {
        if (i === 0) {
            slide.classList.add('active');
            slide.style.transform = 'translateY(0)';
        } else {
            slide.style.transform = 'translateY(100%)';
        }
    });
});
