document.addEventListener('DOMContentLoaded', () => {
    const btnYes = document.getElementById('btn-yes');
    const btnNo = document.getElementById('btn-no');
    const responseMessage = document.getElementById('response-message');
    const questionHeader = document.querySelector('.valentine-question-card h2');
    const btnGroup = document.querySelector('.button-group');
    const quoteElement = document.getElementById('romantic-quote');
    const imageElement = document.getElementById('romantic-image');
    const envelope = document.getElementById('envelope-wrapper');
    const container = document.querySelector('.container');

    // Envelope Opening
    envelope.addEventListener('click', () => {
        envelope.classList.add('open');
        setTimeout(() => {
            envelope.style.display = 'none';
            container.classList.remove('hidden-content');
            container.classList.add('fade-in');
        }, 1200);
    });

    const quotes = [
        "In all the world, there is no heart for me like yours. In all the world, there is no love for you like mine.",
        "I love you not only for what you are, but for what I am when I am with you.",
        "You are my heart, my life, my one and only thought.",
        "Whatever our souls are made of, yours and mine are the same.",
        "My heart is, and always will be, yours.",
        "You are the best thing that has ever been mine.",
        "I want all of you, forever, you and me, every day."
    ];

    // Local images from your folder
    // Suggestion: Place your images in the 'images/' folder named image1.jpg, image2.jpg, etc.
    const localImages = [
        "images/hy.jpg",
        "images/ju.jpg",
        "images/mine.jpg",
        "images/pi.jpg",
        "images/u.jpg"
    ];

    let swapped = false;

    function swapButtons() {
        swapped = !swapped;
        btnNo.style.order = swapped ? "2" : "1";
        btnYes.style.order = swapped ? "1" : "2";
    }

    // Trigger swap on mouse enter - makes it almost impossible to hover
    btnNo.addEventListener('mouseenter', swapButtons);

    // Trigger swap on click attempt - just in case she's really fast!
    btnNo.addEventListener('click', (e) => {
        e.preventDefault();
        swapButtons();
    });

    btnYes.addEventListener('click', () => {
        handleYesClick();
    });

    function handleYesClick() {
        questionHeader.classList.add('hidden');
        btnGroup.classList.add('hidden');
        responseMessage.classList.remove('hidden');
        responseMessage.classList.add('fade-in');

        // Pick random quote
        quoteElement.innerText = quotes[Math.floor(Math.random() * quotes.length)];

        // Use local image
        const randomLocalImg = localImages[Math.floor(Math.random() * localImages.length)];
        imageElement.src = randomLocalImg;

        imageElement.onerror = () => {
            imageElement.src = "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?auto=format&fit=crop&q=80&w=800";
        };

        imageElement.classList.remove('hidden');

        // Show the secret "Reasons" section
        document.getElementById('secret-reasons').classList.remove('hidden');

        triggerCelebration();
    }

    function triggerCelebration() {
        for (let i = 0; i < 100; i++) {
            setTimeout(createCelebrationParticle, i * 40);
        }
    }

    function createCelebrationParticle() {
        const particle = document.createElement('div');
        particle.classList.add('heart-particle');
        const icons = ['❤️', '💖', '💗', '🌹', '✨', '🌸'];
        particle.innerHTML = icons[Math.floor(Math.random() * icons.length)];

        particle.style.left = Math.random() * 100 + 'vw';
        particle.style.animationDuration = (Math.random() * 3 + 3) + 's';
        particle.style.opacity = Math.random() * 0.8 + 0.2;
        particle.style.fontSize = (Math.random() * 25 + 15) + 'px';

        document.getElementById('hearts').appendChild(particle);
        setTimeout(() => particle.remove(), 6000);
    }

    // Reason Hearts Click
    window.revealReason = function (el, msg) {
        if (el.classList.contains('revealed')) return;
        el.classList.add('revealed');
        el.innerHTML = `<span class="reason-text">${msg}</span>`;
        createCelebrationParticle();
    };

    // Adorable Mouse Sparkles
    document.addEventListener('mousemove', (e) => {
        if (Math.random() > 0.9) {
            const sparkle = document.createElement('div');
            sparkle.innerHTML = '✨';
            sparkle.style.position = 'fixed';
            sparkle.style.left = e.clientX + 'px';
            sparkle.style.top = e.clientY + 'px';
            sparkle.style.pointerEvents = 'none';
            sparkle.style.fontSize = '12px';
            sparkle.style.animation = 'fadeOut 1s forwards';
            sparkle.style.zIndex = '9999';
            document.body.appendChild(sparkle);
            setTimeout(() => sparkle.remove(), 1000);
        }
    });
});

// Extra animation for sparkles
const style = document.createElement('style');
style.innerHTML = `
    @keyframes fadeOut {
        0% { transform: translate(0, 0) scale(1); opacity: 1; }
        100% { transform: translate(0, -20px) scale(0); opacity: 0; }
    }
`;
document.head.appendChild(style);
