// Header transparency on scroll
const header = document.getElementById('main-header');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.add('shadow-md');
        header.classList.remove('py-4');
        header.classList.add('py-2');
    } else {
        header.classList.remove('shadow-md');
        header.classList.remove('py-2');
        header.classList.add('py-4');
    }
});

// Hero Slider
const sliderContainer = document.getElementById('hero-slider');
const nextBtn = document.getElementById('next-slide');
const prevBtn = document.getElementById('prev-slide');

const slides = [
    {
        url: 'assets/img/fond.jpg',
        alt: 'Route Madagascar - Paysage'
    },
    {
        url: 'assets/img/fond1.jpg',
        alt: 'Route Madagascar - Horizon'
    }
];

let currentSlide = 0;

function initSlider() {
    slides.forEach((slide, index) => {
        const div = document.createElement('div');
        div.className = `absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === 0 ? 'opacity-100' : 'opacity-0'}`;
        div.style.backgroundImage = `url('${slide.url}')`;
        div.style.backgroundSize = 'cover';
        div.style.backgroundPosition = 'center';
        sliderContainer.appendChild(div);
    });
}

function showSlide(index) {
    const slideElements = sliderContainer.querySelectorAll('div');
    slideElements.forEach((el, i) => {
        el.classList.replace(i === index ? 'opacity-0' : 'opacity-100', i === index ? 'opacity-100' : 'opacity-0');
    });
}

nextBtn?.addEventListener('click', () => {
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
});

prevBtn?.addEventListener('click', () => {
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    showSlide(currentSlide);
});

// Auto slide
setInterval(() => {
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
}, 6000);

initSlider();

// Counter animation
const counters = document.querySelectorAll('.counter');
const speed = 200;

const animateCounters = () => {
    counters.forEach(counter => {
        const updateCount = () => {
            const target = +counter.getAttribute('data-target');
            const count = +counter.innerText;
            const inc = target / speed;

            if (count < target) {
                counter.innerText = Math.ceil(count + inc);
                setTimeout(updateCount, 1);
            } else {
                counter.innerText = target;
            }
        };
        updateCount();
    });
};

// Intersection Observer for scroll animations
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            if (entry.target.classList.contains('counter')) {
                animateCounters();
            }
            if (entry.target.id === 'members-grid') {
                const cards = entry.target.querySelectorAll('.member-card');
                cards.forEach((card, index) => {
                    setTimeout(() => {
                        card.classList.replace('opacity-0', 'opacity-100');
                        card.classList.replace('translate-y-8', 'translate-y-0');
                    }, index * 100);
                });
            } else {
                entry.target.classList.add('animate-fade-in-up');
            }
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Start observing counters and grid
counters.forEach(counter => observer.observe(counter));
const membersGrid = document.getElementById('members-grid');
if (membersGrid) observer.observe(membersGrid);

// Mobile menu toggle (simple version)
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', () => {
        alert('Menu mobile en cours d\'intégration...');
    });
}
