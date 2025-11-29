// DOM Elements
const numberDisplay1 = document.getElementById('numberDisplay1');
const numberDisplay2 = document.getElementById('numberDisplay2');
const numberValue1 = numberDisplay1.querySelector('.number-value');
const numberValue2 = numberDisplay2.querySelector('.number-value');
const minValueInput = document.getElementById('minValue');
const maxValueInput = document.getElementById('maxValue');
const generateBtn = document.getElementById('generateBtn');
const historyContainer = document.getElementById('historyContainer');
const clearBtn = document.getElementById('clearBtn');
const rangeText = document.querySelector('.range-text');
const particlesContainer = document.getElementById('particles');

// History array
let history = [];

// Initialize
updateRangeDisplay();
createParticles();

// Event Listeners
generateBtn.addEventListener('click', generateNumber);
minValueInput.addEventListener('input', updateRangeDisplay);
maxValueInput.addEventListener('input', updateRangeDisplay);
clearBtn.addEventListener('click', clearHistory);

// Keyboard shortcut - Space or Enter to generate
document.addEventListener('keydown', (e) => {
    if (e.code === 'Space' || e.code === 'Enter') {
        e.preventDefault();
        generateNumber();
    }
});

function generateNumber() {
    const min = parseInt(minValueInput.value) || 1;
    const max = parseInt(maxValueInput.value) || 6;

    // Validate range
    if (min > max) {
        alert('Minimum value cannot be greater than maximum value!');
        return;
    }

    if (min < 1) {
        alert('Minimum value must be at least 1!');
        return;
    }

    // Animate button
    generateBtn.style.transform = 'scale(0.95)';
    setTimeout(() => {
        generateBtn.style.transform = '';
    }, 100);

    // Rapid number cycling animation for both dice
    let cycles = 0;
    const maxCycles = 20;
    const cycleInterval = 50;

    const cycleAnimation = setInterval(() => {
        const randomTemp1 = Math.floor(Math.random() * (max - min + 1)) + min;
        const randomTemp2 = Math.floor(Math.random() * (max - min + 1)) + min;
        numberValue1.textContent = randomTemp1;
        numberValue2.textContent = randomTemp2;
        numberValue1.classList.add('animating');
        numberValue2.classList.add('animating');
        
        cycles++;
        if (cycles >= maxCycles) {
            clearInterval(cycleAnimation);
            
            // Generate final numbers
            const finalNumber1 = Math.floor(Math.random() * (max - min + 1)) + min;
            const finalNumber2 = Math.floor(Math.random() * (max - min + 1)) + min;
            
            // Final animation
            setTimeout(() => {
                numberValue1.textContent = finalNumber1;
                numberValue2.textContent = finalNumber2;
                numberValue1.classList.remove('animating');
                numberValue2.classList.remove('animating');
                numberValue1.classList.add('animating');
                numberValue2.classList.add('animating');
                
                // Add to history
                addToHistory(finalNumber1, finalNumber2);
                
                // Create explosion effect
                createExplosion();
                
                setTimeout(() => {
                    numberValue1.classList.remove('animating');
                    numberValue2.classList.remove('animating');
                }, 500);
            }, 100);
        }
    }, cycleInterval);
}

function addToHistory(number1, number2) {
    history.unshift({ num1: number1, num2: number2 });
    
    // Limit history to 20 items
    if (history.length > 20) {
        history.pop();
    }

    updateHistoryDisplay();
}

function updateHistoryDisplay() {
    if (history.length === 0) {
        historyContainer.innerHTML = '<p class="text-muted text-center small">No rolls yet</p>';
        return;
    }

    historyContainer.innerHTML = history
        .map(roll => `<span class="history-item">${roll.num1} + ${roll.num2}</span>`)
        .join('');
}

function clearHistory() {
    history = [];
    updateHistoryDisplay();
}

function updateRangeDisplay() {
    const min = minValueInput.value || 1;
    const max = maxValueInput.value || 6;
    rangeText.textContent = `Range: ${min} - ${max} each`;
}

function createParticles() {
    for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 3 + 's';
        particle.style.animationDuration = (Math.random() * 2 + 2) + 's';
        particlesContainer.appendChild(particle);
    }
}

function createExplosion() {
    const colors = ['#667eea', '#764ba2', '#f093fb', '#4facfe'];
    const explosionCount = 15;

    for (let i = 0; i < explosionCount; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'fixed';
        particle.style.left = '50%';
        particle.style.top = '50%';
        particle.style.width = '10px';
        particle.style.height = '10px';
        particle.style.borderRadius = '50%';
        particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        particle.style.pointerEvents = 'none';
        particle.style.zIndex = '1000';

        document.body.appendChild(particle);

        const angle = (Math.PI * 2 * i) / explosionCount;
        const velocity = 100 + Math.random() * 100;
        const tx = Math.cos(angle) * velocity;
        const ty = Math.sin(angle) * velocity;

        particle.animate([
            { 
                transform: 'translate(-50%, -50%) scale(1)',
                opacity: 1 
            },
            { 
                transform: `translate(calc(-50% + ${tx}px), calc(-50% + ${ty}px)) scale(0)`,
                opacity: 0 
            }
        ], {
            duration: 800,
            easing: 'cubic-bezier(0, 0.5, 0.5, 1)'
        }).onfinish = () => particle.remove();
    }
}

// Initialize with a welcome message
setTimeout(() => {
    numberValue1.classList.add('animating');
    numberValue2.classList.add('animating');
    setTimeout(() => {
        numberValue1.classList.remove('animating');
        numberValue2.classList.remove('animating');
    }, 500);
}, 500);
