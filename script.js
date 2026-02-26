// Coin Flip App
class CoinFlip {
    constructor() {
        this.stats = {
            total: 0,
            heads: 0,
            tails: 0,
            currentStreak: 0,
            currentStreakType: null,
            bestStreak: 0,
            bestStreakType: null
        };
        this.isFlipping = false;
        this.init();
    }

    init() {
        this.coin = document.getElementById('coin');
        this.result = document.getElementById('result');
        this.flipBtn = document.getElementById('flipBtn');
        this.untilHeadsBtn = document.getElementById('untilHeadsBtn');
        this.untilTailsBtn = document.getElementById('untilTailsBtn');
        this.resetBtn = document.getElementById('resetBtn');

        this.flipBtn.addEventListener('click', () => this.flip());
        this.untilHeadsBtn.addEventListener('click', () => this.flipUntil('heads'));
        this.untilTailsBtn.addEventListener('click', () => this.flipUntil('tails'));
        this.resetBtn.addEventListener('click', () => this.reset());

        this.updateDisplay();
    }

    flip() {
        if (this.isFlipping) return;
        
        this.isFlipping = true;
        this.setButtonsDisabled(true);
        
        const isHeads = Math.random() < 0.5;
        const result = isHeads ? 'heads' : 'tails';
        
        // Add flipping animation
        this.coin.classList.add('flipping');
        this.result.textContent = 'Flipping...';
        
        // Wait for animation to complete
        setTimeout(() => {
            this.coin.classList.remove('flipping');
            
            // Set final rotation based on result
            const rotations = 10; // Complete 10 full rotations
            const finalRotation = isHeads ? rotations * 360 : (rotations * 360) + 180;
            this.coin.style.transform = `rotateY(${finalRotation}deg)`;
            
            this.handleResult(result);
            this.isFlipping = false;
            this.setButtonsDisabled(false);
        }, 3000);
    }

    async flipUntil(target) {
        if (this.isFlipping) return;
        
        this.setButtonsDisabled(true);
        let count = 0;
        
        while (true) {
            count++;
            this.result.textContent = `Flip ${count}... Flipping until ${target}...`;
            
            const isHeads = Math.random() < 0.5;
            const result = isHeads ? 'heads' : 'tails';
            
            // Quick flip animation
            this.coin.classList.add('flipping');
            
            await this.delay(300);
            
            this.coin.classList.remove('flipping');
            const rotations = 5 + count;
            const finalRotation = isHeads ? rotations * 360 : (rotations * 360) + 180;
            this.coin.style.transform = `rotateY(${finalRotation}deg)`;
            
            this.handleResult(result, false);
            
            if (result === target) {
                this.result.textContent = `🎉 Got ${target} after ${count} flip${count > 1 ? 's' : ''}!`;
                break;
            }
            
            await this.delay(200);
        }
        
        this.setButtonsDisabled(false);
    }

    handleResult(result, updateDisplay = true) {
        this.stats.total++;
        
        if (result === 'heads') {
            this.stats.heads++;
        } else {
            this.stats.tails++;
        }
        
        // Update streak
        if (this.stats.currentStreakType === result) {
            this.stats.currentStreak++;
        } else {
            this.stats.currentStreak = 1;
            this.stats.currentStreakType = result;
        }
        
        // Update best streak
        if (this.stats.currentStreak > this.stats.bestStreak) {
            this.stats.bestStreak = this.stats.currentStreak;
            this.stats.bestStreakType = result;
        }
        
        if (updateDisplay) {
            const emoji = result === 'heads' ? '👤' : '🦅';
            this.result.innerHTML = `${emoji} <strong>${result.toUpperCase()}</strong>!`;
        }
        
        this.updateDisplay();
        this.saveStats();
    }

    updateDisplay() {
        document.getElementById('totalFlips').textContent = this.stats.total;
        document.getElementById('headsCount').textContent = this.stats.heads;
        document.getElementById('tailsCount').textContent = this.stats.tails;
        
        const headsPercent = this.stats.total > 0 
            ? ((this.stats.heads / this.stats.total) * 100).toFixed(1) 
            : 0;
        const tailsPercent = this.stats.total > 0 
            ? ((this.stats.tails / this.stats.total) * 100).toFixed(1) 
            : 0;
        
        document.getElementById('headsPercent').textContent = `${headsPercent}%`;
        document.getElementById('tailsPercent').textContent = `${tailsPercent}%`;
        
        document.getElementById('currentStreak').textContent = this.stats.currentStreak;
        document.getElementById('streakType').textContent = this.stats.currentStreakType 
            ? this.stats.currentStreakType.toUpperCase() 
            : '-';
        
        document.getElementById('bestStreak').textContent = this.stats.bestStreak;
        document.getElementById('bestStreakType').textContent = this.stats.bestStreakType 
            ? this.stats.bestStreakType.toUpperCase() 
            : '-';
    }

    setButtonsDisabled(disabled) {
        this.flipBtn.disabled = disabled;
        this.untilHeadsBtn.disabled = disabled;
        this.untilTailsBtn.disabled = disabled;
        this.resetBtn.disabled = disabled;
    }

    reset() {
        this.stats = {
            total: 0,
            heads: 0,
            tails: 0,
            currentStreak: 0,
            currentStreakType: null,
            bestStreak: 0,
            bestStreakType: null
        };
        this.coin.style.transform = 'rotateY(0)';
        this.result.textContent = 'Ready to flip!';
        this.updateDisplay();
        localStorage.removeItem('coinFlipStats');
    }

    saveStats() {
        localStorage.setItem('coinFlipStats', JSON.stringify(this.stats));
    }

    loadStats() {
        const saved = localStorage.getItem('coinFlipStats');
        if (saved) {
            this.stats = JSON.parse(saved);
            this.updateDisplay();
        }
    }

    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    const app = new CoinFlip();
    app.loadStats();
});
