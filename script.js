/* Love Calculator - Magical JavaScript */

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    createFloatingHearts();
    createFloatingRoses();
    createSparkles();
    createMagicalParticles();
});

// Create floating hearts in background
function createFloatingHearts() {
    const container = document.getElementById('floatingHearts');
    const hearts = ['💖', '💕', '💗', '💝', '❤️', '💘'];
    
    for (let i = 0; i < 15; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.className = 'floating-heart-bg';
            heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
            heart.style.left = Math.random() * 100 + '%';
            heart.style.top = Math.random() * 100 + '%';
            heart.style.animationDuration = (4 + Math.random() * 4) + 's';
            heart.style.animationDelay = Math.random() * 2 + 's';
            heart.style.fontSize = (1 + Math.random() * 1.5) + 'em';
            container.appendChild(heart);
            
            // Remove and recreate after animation
            setTimeout(() => {
                heart.remove();
                createFloatingHeart();
            }, 8000);
        }, i * 400);
    }
}

function createFloatingHeart() {
    const container = document.getElementById('floatingHearts');
    const hearts = ['💖', '💕', '💗', '💝', '❤️', '💘'];
    const heart = document.createElement('div');
    heart.className = 'floating-heart-bg';
    heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
    heart.style.left = Math.random() * 100 + '%';
    heart.style.top = '100%';
    heart.style.animationDuration = (4 + Math.random() * 4) + 's';
    heart.style.fontSize = (1 + Math.random() * 1.5) + 'em';
    container.appendChild(heart);
    
    setTimeout(() => {
        heart.remove();
        createFloatingHeart();
    }, 8000);
}

// Create floating roses
function createFloatingRoses() {
    const container = document.getElementById('floatingRoses');
    const roses = ['🌹', '🥀', '🌸', '🌺', '🏵️'];
    
    for (let i = 0; i < 10; i++) {
        setTimeout(() => {
            const rose = document.createElement('div');
            rose.className = 'floating-rose';
            rose.textContent = roses[Math.floor(Math.random() * roses.length)];
            rose.style.left = Math.random() * 100 + '%';
            rose.style.top = Math.random() * 100 + '%';
            rose.style.animationDuration = (5 + Math.random() * 5) + 's';
            rose.style.animationDelay = Math.random() * 3 + 's';
            rose.style.fontSize = (1.2 + Math.random() * 1) + 'em';
            container.appendChild(rose);
            
            setTimeout(() => {
                rose.remove();
                createFloatingRose();
            }, 10000);
        }, i * 600);
    }
}

function createFloatingRose() {
    const container = document.getElementById('floatingRoses');
    const roses = ['🌹', '🥀', '🌸', '🌺', '🏵️'];
    const rose = document.createElement('div');
    rose.className = 'floating-rose';
    rose.textContent = roses[Math.floor(Math.random() * roses.length)];
    rose.style.left = Math.random() * 100 + '%';
    rose.style.top = '100%';
    rose.style.animationDuration = (5 + Math.random() * 5) + 's';
    rose.style.fontSize = (1.2 + Math.random() * 1) + 'em';
    container.appendChild(rose);
    
    setTimeout(() => {
        rose.remove();
        createFloatingRose();
    }, 10000);
}

// Create sparkle effects
function createSparkles() {
    const container = document.getElementById('sparkles');
    const sparkles = ['✨', '⭐', '🌟', '💫', '✦'];
    
    for (let i = 0; i < 25; i++) {
        setTimeout(() => {
            const sparkle = document.createElement('div');
            sparkle.className = 'sparkle';
            sparkle.textContent = sparkles[Math.floor(Math.random() * sparkles.length)];
            sparkle.style.left = Math.random() * 100 + '%';
            sparkle.style.top = Math.random() * 100 + '%';
            sparkle.style.animationDuration = (2 + Math.random() * 3) + 's';
            sparkle.style.fontSize = (1 + Math.random() * 1.5) + 'em';
            container.appendChild(sparkle);
            
            setTimeout(() => {
                sparkle.remove();
                createSparkle();
            }, 5000);
        }, i * 200);
    }
}

function createSparkle() {
    const container = document.getElementById('sparkles');
    const sparkles = ['✨', '⭐', '🌟', '💫', '✦'];
    const sparkle = document.createElement('div');
    sparkle.className = 'sparkle';
    sparkle.textContent = sparkles[Math.floor(Math.random() * sparkles.length)];
    sparkle.style.left = Math.random() * 100 + '%';
    sparkle.style.top = Math.random() * 100 + '%';
    sparkle.style.animationDuration = (2 + Math.random() * 3) + 's';
    sparkle.style.fontSize = (1 + Math.random() * 1.5) + 'em';
    container.appendChild(sparkle);
    
    setTimeout(() => {
        sparkle.remove();
        createSparkle();
    }, 5000);
}

// Create magical particles
function createMagicalParticles() {
    const container = document.getElementById('magicalParticles');
    
    for (let i = 0; i < 30; i++) {
        setTimeout(() => {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.left = Math.random() * 100 + '%';
            particle.style.top = '100%';
            particle.style.animationDuration = (6 + Math.random() * 4) + 's';
            particle.style.animationDelay = Math.random() * 2 + 's';
            particle.style.width = (2 + Math.random() * 4) + 'px';
            particle.style.height = particle.style.width;
            container.appendChild(particle);
            
            setTimeout(() => {
                particle.remove();
                createParticle();
            }, 10000);
        }, i * 300);
    }
}

function createParticle() {
    const container = document.getElementById('magicalParticles');
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.style.left = Math.random() * 100 + '%';
    particle.style.top = '100%';
    particle.style.animationDuration = (6 + Math.random() * 4) + 's';
    particle.style.width = (2 + Math.random() * 4) + 'px';
    particle.style.height = particle.style.width;
    container.appendChild(particle);
    
    setTimeout(() => {
        particle.remove();
        createParticle();
    }, 10000);
}

// Love Calculator Function
function calculateLove() {
    const yourName = document.getElementById('yourName').value.trim();
    const crushName = document.getElementById('crushName').value.trim();
    const loadingContainer = document.getElementById('loadingContainer');
    const resultDisplay = document.getElementById('resultDisplay');
    const resultPercentage = document.getElementById('resultPercentage');
    const resultMessage = document.getElementById('resultMessage');
    const resultLabel = document.getElementById('resultLabel');
    
    if (!yourName || !crushName) {
        alert('Please enter both names! 💕');
        return;
    }
    
    // Hide result and show loading
    resultDisplay.style.display = 'none';
    loadingContainer.style.display = 'block';
    
    // Calculate love percentage based on names (magical algorithm!)
    const combinedNames = (yourName + crushName).toLowerCase();
    let hash = 0;
    for (let i = 0; i < combinedNames.length; i++) {
        hash = combinedNames.charCodeAt(i) + ((hash << 5) - hash);
    }
    
    // Generate percentage with some magic
    const basePercentage = Math.abs(hash % 100);
    const lovePercentage = Math.max(basePercentage, 20); // Minimum 20%
    
    // Simulate calculation time for dramatic effect
    setTimeout(() => {
        loadingContainer.style.display = 'none';
        resultDisplay.style.display = 'block';
        
        // Animate percentage
        animatePercentage(0, lovePercentage);
        
        // Set message based on percentage
        setMessage(lovePercentage);
        
        // Create celebration effects
        createConfetti();
        createLoveBurst();
        
    }, 2000);
}

function animatePercentage(start, end) {
    const resultPercentage = document.getElementById('resultPercentage');
    let current = start;
    const increment = end / 30;
    const duration = 1500;
    const stepTime = duration / 30;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= end) {
            current = end;
            clearInterval(timer);
        }
        resultPercentage.textContent = Math.floor(current) + '%';
    }, stepTime);
}

function setMessage(percentage) {
    const resultMessage = document.getElementById('resultMessage');
    const resultLabel = document.getElementById('resultLabel');
    
    if (percentage >= 95) {
        resultLabel.textContent = 'Soulmates! 💑';
        resultMessage.textContent = 'You are meant to be together forever!';
    } else if (percentage >= 85) {
        resultLabel.textContent = 'Perfect Match! 💕';
        resultMessage.textContent = 'A beautiful love story begins!';
    } else if (percentage >= 70) {
        resultLabel.textContent = 'Great Love! 💖';
        resultMessage.textContent = 'There is definitely something special!';
    } else if (percentage >= 50) {
        resultLabel.textContent = 'Good Chance! 💗';
        resultMessage.textContent = 'Give it a try, love might bloom!';
    } else if (percentage >= 30) {
        resultLabel.textContent = 'Friendship Love! 💝';
        resultMessage.textContent = 'Start as friends and see where it goes!';
    } else {
        resultLabel.textContent = 'Mystery Love! 🌟';
        resultMessage.textContent = 'Who knows? Love works in mysterious ways!';
    }
}

// Confetti Effect
function createConfetti() {
    const confettiContainer = document.createElement('div');
    confettiContainer.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;pointer-events:none;z-index:9999;';
    document.body.appendChild(confettiContainer);
    
    const confettiEmojis = ['🎊', '🎉', '💖', '💕', '✨', '⭐', '🌟', '💝', '❤️', '💘'];
    
    for (let i = 0; i < 60; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.textContent = confettiEmojis[Math.floor(Math.random() * confettiEmojis.length)];
            confetti.style.cssText = `
                position: absolute;
                left: ${Math.random() * 100}%;
                top: -50px;
                font-size: ${1.5 + Math.random() * 2}em;
                animation: confettiFall ${2 + Math.random() * 2}s linear forwards;
            `;
            confettiContainer.appendChild(confetti);
            
            setTimeout(() => confetti.remove(), 4000);
        }, i * 40);
    }
    
    setTimeout(() => confettiContainer.remove(), 5000);
}

// Love Burst Effect
function createLoveBurst() {
    const burstContainer = document.createElement('div');
    burstContainer.style.cssText = 'position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);pointer-events:none;z-index:9998;';
    document.body.appendChild(burstContainer);
    
    const hearts = ['💖', '💕', '💗', '💝', '❤️'];
    
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
            const angle = (i / 20) * 360;
            const distance = 100 + Math.random() * 100;
            heart.style.cssText = `
                position: absolute;
                font-size: ${1.5 + Math.random()}em;
                animation: burstOut 1.5s ease-out forwards;
                transform: rotate(${angle}deg) translateY(0);
            `;
            burstContainer.appendChild(heart);
            
            setTimeout(() => heart.remove(), 1500);
        }, i * 50);
    }
    
    setTimeout(() => burstContainer.remove(), 2000);
}

// Gallery hearts click effect
document.querySelectorAll('.gallery-heart').forEach(heart => {
    heart.addEventListener('click', function() {
        const value = this.getAttribute('data-value');
        createHeartExplosion(this);
    });
});

function createHeartExplosion(element) {
    const rect = element.getBoundingClientRect();
    const explosionContainer = document.createElement('div');
    explosionContainer.style.cssText = 'position:fixed;pointer-events:none;z-index:9999;';
    explosionContainer.style.left = rect.left + rect.width/2 + 'px';
    explosionContainer.style.top = rect.top + rect.height/2 + 'px';
    document.body.appendChild(explosionContainer);
    
    const hearts = ['💖', '💕', '💗', '💝', '❤️', '💘'];
    
    for (let i = 0; i < 12; i++) {
        const heart = document.createElement('div');
        heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
        const angle = (i / 12) * 360;
        heart.style.cssText = `
            position: absolute;
            font-size: 1.5em;
            animation: explode 1s ease-out forwards;
            transform: rotate(${angle}deg);
        `;
        explosionContainer.appendChild(heart);
        
        setTimeout(() => heart.remove(), 1000);
    }
    
    setTimeout(() => explosionContainer.remove(), 1200);
}

// Add CSS animations dynamically
const dynamicStyles = document.createElement('style');
dynamicStyles.textContent = `
    .floating-heart-bg {
        position: absolute;
        font-size: 1.5em;
        animation: floatUp 8s ease-out forwards;
        opacity: 0.7;
    }
    
    @keyframes floatUp {
        0% {
            transform: translateY(0) scale(0) rotate(0deg);
            opacity: 0;
        }
        10% {
            opacity: 0.7;
            transform: translateY(-30px) scale(1) rotate(10deg);
        }
        90% {
            opacity: 0.5;
        }
        100% {
            transform: translateY(-150px) scale(0.5) rotate(-10deg);
            opacity: 0;
        }
    }
    
    .floating-rose {
        position: absolute;
        font-size: 1.5em;
        animation: roseFloat 10s ease-out forwards;
        opacity: 0.6;
    }
    
    @keyframes roseFloat {
        0% {
            transform: translateY(0) scale(0) rotate(0deg);
            opacity: 0;
        }
        15% {
            opacity: 0.6;
            transform: translateY(-50px) scale(1) rotate(15deg);
        }
        85% {
            opacity: 0.4;
        }
        100% {
            transform: translateY(-200px) scale(0.3) rotate(-15deg);
            opacity: 0;
        }
    }
    
    @keyframes confettiFall {
        0% {
            transform: translateY(0) rotate(0deg) scale(1);
            opacity: 1;
        }
        100% {
            transform: translateY(100vh) rotate(720deg) scale(0.3);
            opacity: 0;
        }
    }
    
    @keyframes burstOut {
        0% {
            transform: rotate(var(--angle)) translateY(0) scale(1);
            opacity: 1;
        }
        100% {
            transform: rotate(var(--angle)) translateY(-150px) scale(0);
            opacity: 0;
        }
    }
    
    @keyframes explode {
        0% {
            transform: translate(0, 0) scale(1);
            opacity: 1;
        }
        100% {
            transform: translate(calc(cos(var(--angle)) * 100px), calc(sin(var(--angle)) * 100px)) scale(0);
            opacity: 0;
        }
    }
`;
document.head.appendChild(dynamicStyles);

// Add floating styles
const floatStyles = document.createElement('style');
floatStyles.textContent = `
    .floating-heart-bg {
        position: absolute;
        animation: floatUp 8s ease-out forwards;
    }
    
    @keyframes floatUp {
        0% {
            transform: translateY(0) scale(0);
            opacity: 0;
        }
        10% {
            opacity: 0.7;
            transform: translateY(-30px) scale(1);
        }
        90% {
            opacity: 0.5;
        }
        100% {
            transform: translateY(-150px) scale(0.5);
            opacity: 0;
        }
    }
    
    .floating-rose {
        position: absolute;
        animation: roseFloat 10s ease-out forwards;
    }
    
    @keyframes roseFloat {
        0% {
            transform: translateY(0) scale(0);
            opacity: 0;
        }
        15% {
            opacity: 0.6;
            transform: translateY(-50px) scale(1);
        }
        85% {
            opacity: 0.4;
        }
        100% {
            transform: translateY(-200px) scale(0.3);
            opacity: 0;
        }
    }
`;
document.head.appendChild(floatStyles);

// Smooth scroll for better UX
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});
