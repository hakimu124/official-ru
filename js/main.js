/**
 * Core Portfolio Logic
 * Typing Effects, Cursor Glow, and Interactivity
 */

document.addEventListener('DOMContentLoaded', () => {
    initTypingEffect();
    initCursorGlow();
});

function initTypingEffect() {
    const textElement = document.getElementById('typing-text');
    const phrases = [
        "Safaricom Employee",
        "Tech Enthusiast",
        "Creative Thinker",
        "Innovation Seeker"
    ];

    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typeSpeed = 100;

    function type() {
        const currentPhrase = phrases[phraseIndex];

        if (isDeleting) {
            textElement.textContent = currentPhrase.substring(0, charIndex - 1);
            charIndex--;
            typeSpeed = 50;
        } else {
            textElement.textContent = currentPhrase.substring(0, charIndex);
            charIndex++;
            typeSpeed = 150;
        }

        if (!isDeleting && charIndex === currentPhrase.length) {
            isDeleting = true;
            typeSpeed = 2000; // Pause at end
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            typeSpeed = 500;
        }

        setTimeout(type, typeSpeed);
    }

    type();
}

function initCursorGlow() {
    const cursor = document.getElementById('cursor');

    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    });

    document.addEventListener('mousedown', () => {
        cursor.style.width = '200px';
        cursor.style.height = '200px';
    });

    document.addEventListener('mouseup', () => {
        cursor.style.width = '400px';
        cursor.style.height = '400px';
    });
}
