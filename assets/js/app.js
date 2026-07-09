// Simple interaction logic script for Tellix Landing Platform
document.addEventListener('DOMContentLoaded', () => {
    const pricingCards = document.querySelectorAll('.price-card');
    
    // Aesthetic interaction highlight for pricing choices
    pricingCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            if(!card.classList.contains('featured')) {
                card.style.borderColor = 'rgba(255, 255, 255, 0.2)';
            }
        });
        card.addEventListener('mouseleave', () => {
            if(!card.classList.contains('featured')) {
                card.style.borderColor = 'rgba(255, 255, 255, 0.07)';
            }
        });
    });
});