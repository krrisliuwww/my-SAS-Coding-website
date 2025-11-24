document.addEventListener('DOMContentLoaded', () => {
    // 1. Smooth Scrolling untuk Navigasi dan CTA
    document.querySelectorAll('a[href^="#"], #hero-cta').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href') || '#collection';
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                e.preventDefault();
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // 2. Efek Hover Estetik pada Product Card
    const productCards = document.querySelectorAll('.product-card');
    productCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            // Memberikan bayangan yang lebih jelas saat mouse masuk
            card.style.boxShadow = '0 15px 30px var(--shadow-color)';
        });
        card.addEventListener('mouseleave', () => {
            // Mengembalikan bayangan normal saat mouse keluar
            card.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.08)';
        });
    });
});