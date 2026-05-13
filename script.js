const clickBtn = document.getElementById('click-btn');
const timeDisplay = document.getElementById('time-display');
const clickDisplay = document.getElementById('click-display');
const resultCard = document.getElementById('result-card');
const cpsDisplay = document.getElementById('cps-display');
const resetBtn = document.getElementById('reset-btn');

let clicks = 0;
let timeLeft = 10.0;
let timerInterval = null;
let isTesting = false;
let testFinished = false;

function startTest() {
    isTesting = true;
    clickBtn.textContent = 'CLICK!';
    
    // Use performance.now() for more accurate timing
    const startTime = performance.now();
    const duration = 10.0 * 1000; // 10 seconds in milliseconds
    
    timerInterval = setInterval(() => {
        const elapsedTime = performance.now() - startTime;
        timeLeft = Math.max(0, (duration - elapsedTime) / 1000);
        
        timeDisplay.textContent = timeLeft.toFixed(1);
        
        if (timeLeft <= 0) {
            endTest();
        }
    }, 50); // High frequency update for smoother countdown
}

function endTest() {
    clearInterval(timerInterval);
    isTesting = false;
    testFinished = true;
    clickBtn.disabled = true;
    clickBtn.textContent = 'TIME UP';
    timeDisplay.textContent = "0.0";
    
    const cps = (clicks / 10.0).toFixed(2);
    cpsDisplay.textContent = cps;
    
    resultCard.classList.remove('hidden');
}

function resetTest() {
    clicks = 0;
    timeLeft = 10.0;
    isTesting = false;
    testFinished = false;
    
    timeDisplay.textContent = timeLeft.toFixed(1);
    clickDisplay.textContent = clicks;
    
    clickBtn.disabled = false;
    clickBtn.textContent = 'CLICK TO START';
    
    resultCard.classList.add('hidden');
}

clickBtn.addEventListener('mousedown', (e) => {
    // prevent text selection and default button behavior causing focus issues
    e.preventDefault();
    
    if (testFinished) return;
    
    if (!isTesting) {
        startTest();
    }
    
    clicks++;
    clickDisplay.textContent = clicks;
});

// Support keyboard clicking (Space/Enter)
clickBtn.addEventListener('keydown', (e) => {
    if (e.code === 'Space' || e.code === 'Enter') {
        e.preventDefault(); // Prevent default scroll on Space
        
        if (testFinished) return;
        
        if (!isTesting) {
            startTest();
        }
        
        clicks++;
        clickDisplay.textContent = clicks;
    }
});

resetBtn.addEventListener('click', resetTest);
