document.addEventListener('DOMContentLoaded', () => {
    const openBtn = document.getElementById('open-wish');
    const modal = document.getElementById('wish-modal');
    const closeBtn = document.getElementById('close-modal');
    const bgMusic = document.getElementById('bg-music');
    const whatsappBtn = document.getElementById('whatsapp-share');

    // Confetti logic
    const fireConfetti = () => {
        const count = 200;
        const defaults = {
            origin: { y: 0.7 },
            colors: ['#0F9D58', '#D4AF37', '#A8E6CF', '#FFFFFF']
        };

        function fire(particleRatio, opts) {
            confetti({
                ...defaults,
                ...opts,
                particleCount: Math.floor(count * particleRatio)
            });
        }

        fire(0.25, { spread: 26, startVelocity: 55 });
        fire(0.2, { spread: 60 });
        fire(0.35, { spread: 100, decay: 0.91, scalar: 0.8 });
        fire(0.1, { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2 });
        fire(0.1, { spread: 120, startVelocity: 45 });
    };

    // Open Wish
    openBtn.addEventListener('click', () => {
        modal.classList.add('active');
        fireConfetti();
        
        // Try to play music (might require interaction)
        if (bgMusic) {
            bgMusic.play().catch(err => console.log("Audio play blocked: ", err));
            bgMusic.volume = 0.3;
        }
    });

    // Close Wish
    closeBtn.addEventListener('click', () => {
        modal.classList.remove('active');
    });

    // Close on outside click
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
        }
    });

    // WhatsApp Share
    const currentUrl = window.location.href;
    const shareText = "Wishing you a very happy Eid Mubarak! Check out this special wish: " + currentUrl;
    whatsappBtn.href = `https://wa.me/?text=${encodeURIComponent(shareText)}`;
});
