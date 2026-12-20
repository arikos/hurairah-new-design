document.addEventListener('DOMContentLoaded', () => {
    
    // --- Hero Background GIF Slider Logic ---
    const heroSlides = document.querySelectorAll('.hero-bg-slide');
    let heroIndex = 0;
    
    if (heroSlides.length > 0) {
        setInterval(() => {
            heroSlides[heroIndex].classList.remove('active');
            heroIndex = (heroIndex + 1) % heroSlides.length;
            heroSlides[heroIndex].classList.add('active');
        }, 6000); // Changes background GIF every 6 seconds
    }

    // --- 3-Second Auto-Playing Carousel Logic ---
    const track = document.getElementById('carouselTrack');
    const slides = document.querySelectorAll('.carousel-slide');
    const dotsContainer = document.getElementById('carouselDots');
    const progressFill = document.getElementById('progressFill');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    
    let currentIndex = 0;
    const slideInterval = 3000; // Reduced to 3 seconds for faster engagement
    let autoPlayTimer;
    let progressTimer;

    // Create dots dynamically
    slides.forEach((_, index) => {
        const dot = document.createElement('div');
        dot.classList.add('dot');
        if (index === 0) dot.classList.add('active');
        dot.addEventListener('click', () => goToSlide(index));
        dotsContainer.appendChild(dot);
    });

    const dots = document.querySelectorAll('.dot');

    function updateCarousel() {
        track.style.transform = `translateX(-${currentIndex * 100}%)`;
        dots.forEach(dot => dot.classList.remove('active'));
        dots[currentIndex].classList.add('active');
        resetProgress();
    }

    function nextSlide() {
        currentIndex = (currentIndex + 1) % slides.length;
        updateCarousel();
    }

    function prevSlide() {
        currentIndex = (currentIndex - 1 + slides.length) % slides.length;
        updateCarousel();
    }

    function goToSlide(index) {
        currentIndex = index;
        updateCarousel();
        resetAutoPlay();
    }

    function startAutoPlay() {
        autoPlayTimer = setInterval(nextSlide, slideInterval);
        animateProgress();
    }

    function resetAutoPlay() {
        clearInterval(autoPlayTimer);
        clearInterval(progressTimer);
        startAutoPlay();
    }

    function animateProgress() {
        let width = 0;
        const step = 100 / (slideInterval / 50); // Update every 50ms
        progressTimer = setInterval(() => {
            width += step;
            if (progressFill) progressFill.style.width = `${width}%`;
        }, 50);
    }

    function resetProgress() {
        if (progressFill) progressFill.style.width = '0%';
    }

    // Event Listeners for Controls
    if (nextBtn) nextBtn.addEventListener('click', () => { nextSlide(); resetAutoPlay(); });
    if (prevBtn) prevBtn.addEventListener('click', () => { prevSlide(); resetAutoPlay(); });

    // Pause on hover
    const carouselContainer = document.querySelector('.carousel-container');
    if (carouselContainer) {
        carouselContainer.addEventListener('mouseenter', () => {
            clearInterval(autoPlayTimer);
            clearInterval(progressTimer);
        });
        carouselContainer.addEventListener('mouseleave', startAutoPlay);
    }

    // Start the carousel if it exists on the page
    if (slides.length > 0) {
        startAutoPlay();
    }

    // --- Scroll Reveal Animations ---
    const revealElements = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.1 });

    revealElements.forEach(el => revealObserver.observe(el));
});