
// =====================================
// FLOATING HEARTS & PETALS
// =====================================

const heartContainer = document.getElementById("hearts");
const petalContainer = document.getElementById("petals");

const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

let idle = false;
let idleTimer;

const MAX_HEARTS = 35;
const MAX_PETALS = 20;

function createHeart() {
    if (heartContainer.children.length >= MAX_HEARTS) return;

    const heart = document.createElement("span");

    heart.className = "heart";
    heart.textContent = Math.random() > 0.5 ? "♥" : "♡";

    heart.style.left = Math.random() * 100 + "%";
    heart.style.fontSize = (12 + Math.random() * 20) + "px";
    heart.style.animationDuration = (5 + Math.random() * 5) + "s";

    heartContainer.appendChild(heart);

    heart.addEventListener("animationend", () => heart.remove());
}

function createPetal() {
    if (petalContainer.children.length >= MAX_PETALS) return;

    const petal = document.createElement("span");

    petal.className = "petal";
    petal.textContent = Math.random() > 0.5 ? "🌸" : "🌷";

    petal.style.left = Math.random() * 100 + "%";
    petal.style.fontSize = (12 + Math.random() * 14) + "px";
    petal.style.animationDuration = (7 + Math.random() * 6) + "s";

    petalContainer.appendChild(petal);

    petal.addEventListener("animationend", () => petal.remove());
}

function updateIdle() {
    idle = true;
}

function resetIdle() {
    idle = false;

    clearTimeout(idleTimer);

    idleTimer = setTimeout(updateIdle, 5000);
}

if (!reduceMotion) {
    const interactionEvents = [
        "mousemove",
        "mousedown",
        "keydown",
        "touchstart",
        "scroll"
    ];

    interactionEvents.forEach(event => {
        window.addEventListener(event, resetIdle, { passive: true });
    });

    resetIdle();

    // Normal background particles
    setInterval(createHeart, 1400);
    setInterval(createPetal, 2300);

    // More particles after five seconds of inactivity
    setInterval(() => {
        if (!idle) return;

        createHeart();
        createHeart();
        createHeart();
        createPetal();
    }, 700);
}


// =====================================
// SCROLL REVEAL
// =====================================

const revealSections = document.querySelectorAll(
    ".greeting, .letter-section, .promise-section, .secret-section"
);

revealSections.forEach(section => {
    section.classList.add("reveal");
});

const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

revealSections.forEach(section => {
    revealObserver.observe(section);
});


// =====================================
// GARDEN BLOOM EFFECT
// =====================================

const garden = document.querySelector(".garden-background");

let bloomCount = 0;
const maxBlooms = 18;

const flowerTypes = ["🌸", "🌷", "🌼", "✿", "❀"];

function growFlowers() {
    if (bloomCount >= maxBlooms) return;

    for (let i = 0; i < 3; i++) {
        if (bloomCount >= maxBlooms) break;

        const flower = document.createElement("span");

        flower.className = "growing-flower";
        flower.textContent =
            flowerTypes[Math.floor(Math.random() * flowerTypes.length)];

        const leftSide = Math.random() > 0.5;

        flower.style.left = leftSide
            ? Math.random() * 9 + "%"
            : (88 + Math.random() * 9) + "%";

        flower.style.top = (10 + Math.random() * 80) + "%";

        garden.appendChild(flower);
        bloomCount++;
    }
}

const bloomObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            growFlowers();
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.3
});

document.querySelectorAll(
    ".greeting, .letter-section, .promise-section, .secret-section"
).forEach(section => {
    bloomObserver.observe(section);
});


// =====================================


// =====================================
// DENSE FLOWING LOVE HEART
// =====================================

const loveCanvas = document.getElementById("loveHeart");
const loveCtx = loveCanvas.getContext("2d");
const secretMessage = document.getElementById("secretMessage");

let loveParticles = [];
let heartWidth = 480;
let heartHeight = 380;

let heartOpened = false;
let heartGathered = false;
let animationFrame = null;

const LOVE_COUNT = 950;

// KEEP THE SECRET HIDDEN UNTIL CLICKED
secretMessage.hidden = true;

// MATHEMATICAL HEART SHAPE
function heartShape(x, y) {
    return Math.pow(x * x + y * y - 1, 3)
        - x * x * Math.pow(y, 3) <= 0;
}

// CREATE PARTICLES
function createLoveHeart() {
    loveParticles = [];

    const scale = Math.min(
        heartWidth * 0.39,
        heartHeight * 0.39
    );

    let attempts = 0;

    while (
        loveParticles.length < LOVE_COUNT &&
        attempts < LOVE_COUNT * 12
    ) {
        attempts++;

        const x = Math.random() * 2.5 - 1.25;
        const y = Math.random() * 2.5 - 1.25;

        if (!heartShape(x, y)) continue;

        const targetX = heartWidth / 2 + x * scale;
        const targetY = heartHeight / 2 - y * scale;

        const angle = Math.random() * Math.PI * 2;
        const distance = Math.random() * 2;

        loveParticles.push({
            x: heartWidth / 2 + Math.cos(angle) * heartWidth,
            y: heartHeight / 2 + Math.sin(angle) * heartHeight,

            targetX: targetX + (Math.random() - 0.5) * distance,
            targetY: targetY + (Math.random() - 0.5) * distance,

            size: 5.5 + Math.random() * 4,
            alpha: 0.55 + Math.random() * 0.4,
            phase: Math.random() * Math.PI * 2,

            scatterX: (Math.random() - 0.5) * heartWidth * 2.5,
            scatterY: (Math.random() - 0.5) * heartHeight * 2.5
        });
    }
}

// DRAW HEART
function drawLoveHeart(time = 0) {
    loveCtx.clearRect(0, 0, heartWidth, heartHeight);

    loveParticles.forEach(p => {
        let x = p.x;
        let y = p.y;

        if (heartGathered && !heartOpened) {
            const beat = Math.sin(time * 0.002 + p.phase);
            x += beat * 1.5;
            y += beat * 1.5;
        }

        loveCtx.font = `bold ${p.size}px Georgia`;
        loveCtx.textAlign = "center";
        loveCtx.textBaseline = "middle";
        loveCtx.fillStyle = `rgba(190, 105, 140, ${p.alpha})`;

        loveCtx.fillText("LOVE", x, y);
    });
}

// ANIMATION LOOP
function animateLoveHeart(time = 0) {
    let allGathered = true;

    loveParticles.forEach(p => {
        if (!heartOpened) {
            const dx = p.targetX - p.x;
            const dy = p.targetY - p.y;

            p.x += dx * 0.035;
            p.y += dy * 0.035;

            if (Math.abs(dx) > 1.5 || Math.abs(dy) > 1.5) {
                allGathered = false;
            }
        } else {
            const destinationX = p.targetX + p.scatterX;
            const destinationY = p.targetY + p.scatterY;

            p.x += (destinationX - p.x) * 0.035;
            p.y += (destinationY - p.y) * 0.035;
        }
    });

    if (!heartOpened && allGathered) {
        heartGathered = true;
    }

    drawLoveHeart(time);

    if (heartOpened) {
        const stillScattering = loveParticles.some(p => {
            const destinationX = p.targetX + p.scatterX;
            const destinationY = p.targetY + p.scatterY;

            return (
                Math.abs(p.x - destinationX) > 2 ||
                Math.abs(p.y - destinationY) > 2
            );
        });

        if (stillScattering) {
            animationFrame = requestAnimationFrame(animateLoveHeart);
        } else {
            animationFrame = null;
        }
    } else {
        animationFrame = requestAnimationFrame(animateLoveHeart);
    }
}

// START ANIMATION ONLY IF IT IS NOT ALREADY RUNNING
function startHeartAnimation() {
    if (animationFrame === null && !reduceMotion) {
        animationFrame = requestAnimationFrame(animateLoveHeart);
    }
}

// RESIZE CANVAS
function resizeLoveHeart() {
    const rect = loveCanvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    heartWidth = rect.width;
    heartHeight = rect.height;

    loveCanvas.width = Math.round(heartWidth * dpr);
    loveCanvas.height = Math.round(heartHeight * dpr);

    loveCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

    createLoveHeart();

    if (heartOpened || reduceMotion) {
        loveParticles.forEach(p => {
            p.x = heartOpened
                ? p.targetX + p.scatterX
                : p.targetX;

            p.y = heartOpened
                ? p.targetY + p.scatterY
                : p.targetY;
        });
    }

    heartGathered = heartOpened || reduceMotion;

    drawLoveHeart();

    startHeartAnimation();
}

// CLICK TO REVEAL
function openLoveHeart() {
    if (heartOpened) return;

    heartOpened = true;

    // THIS IS THE ONLY PLACE THAT REVEALS THE SECRET
    secretMessage.hidden = false;

    if (reduceMotion) {
        loveParticles.forEach(p => {
            p.x = p.targetX + p.scatterX;
            p.y = p.targetY + p.scatterY;
        });

        drawLoveHeart();
        return;
    }

    startHeartAnimation();
}

// MOUSE / TOUCH
loveCanvas.addEventListener("click", openLoveHeart);

// KEYBOARD ACCESS
loveCanvas.addEventListener("keydown", event => {
    if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openLoveHeart();
    }
});

// INITIALIZE
window.addEventListener("resize", resizeLoveHeart);

resizeLoveHeart();

