const scroll = new LocomotiveScroll({
    el: document.querySelector('[data-scroll-container]'),
    smooth: true,
    lerp: 0.1,
    multiplier: 1,
    firefoxMultiplier: 2,
    touchMultiplier: 2,
    smoothMobile: false // Desactivar smooth en mobile para evitar el rebote horizontal
});

// Cursor instantáneo
const cursor = document.querySelector('.cursor');
window.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
});

// Hovers del cursor
document.querySelectorAll('a, .menu-item, .logo, h1, h2, .bean-card img').forEach(el => {
    el.addEventListener('mouseenter', () => cursor.style.transform = 'translate(-50%, -50%) scale(4)');
    el.addEventListener('mouseleave', () => cursor.style.transform = 'translate(-50%, -50%) scale(1)');
});

// Mobile Toggle
const mobileToggle = document.querySelector('.mobile-toggle');
const navLinks = document.querySelector('.nav-links');

if (mobileToggle) {
    mobileToggle.addEventListener('click', () => {
        mobileToggle.classList.toggle('active');
        navLinks.classList.toggle('active');
    });
}

// Close mobile menu on link click
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        mobileToggle.classList.remove('active');
        navLinks.classList.remove('active');
    });
});

// Animación de Carga + Entrada de Hero
window.addEventListener('load', () => {
    const tl = gsap.timeline();

    // 1. Desaparece el texto del loader
    tl.to('.loader-text', {
        duration: 1,
        opacity: 0,
        y: -20
    })
        // 2. Sube el telón del loader
        .to('.loader', {
            duration: 0.8,
            height: 0,
            ease: "expo.inOut"
        })
        // 3. ENTRADA DEL HERO (Desde los costados)
        // El texto viene de la izquierda
        .from('.animate-left', {
            x: -150,
            opacity: 0,
            duration: 1.2,
            ease: "power4.out",
            stagger: 0.2
        }, "-=0.2") // Empieza un poquito antes de que termine el loader
        // La foto viene de la derecha
        .from('.animate-right', {
            x: 150,
            opacity: 0,
            duration: 1.2,
            ease: "power4.out"
        }, "-=1"); // Se solapa con la entrada del texto para que sea fluido
});
