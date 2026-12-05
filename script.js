// ============================================================================
// SINTERKLAAS ESCAPE ROOM - PAPA & MAMA VERSIE
// ============================================================================

const gameState = {
    currentScreen: 'screen-intro',
    currentRole: null,  // 'papa' of 'mama'
    papa: {
        chessCompleted: false,
        chessDigit: null,
        mathCompleted: false,
        mathDigit: null,
        chessHints: 0,
        mathHints: 0
    },
    mama: {
        psychologyCompleted: false,
        psychologyDigit: null,
        cookingCompleted: false,
        cookingDigit: null,
        psychologyHints: 0,
        cookingHints: 0
    },
    gameCompleted: false
};

// ============================================================================
// SAVE & LOAD
// ============================================================================

function loadGameState() {
    const saved = localStorage.getItem('sinterklaasGameState');
    if (saved) {
        const state = JSON.parse(saved);
        Object.assign(gameState, state);
        goToScreen(gameState.currentScreen, false);
        updateProgressBar();
        updateDisplay();
    }
}

function saveGameState() {
    localStorage.setItem('sinterklaasGameState', JSON.stringify(gameState));
}

// ============================================================================
// SCHERMNAVIGATIE
// ============================================================================

function goToScreen(screenId, saveState = true) {
    // Verberg huidige scherm
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });

    // Toon nieuw scherm
    const newScreen = document.getElementById(screenId);
    if (newScreen) {
        newScreen.classList.add('active');
        gameState.currentScreen = screenId;
        window.scrollTo(0, 0);
    }

    if (saveState) {
        saveGameState();
    }

    updateProgressBar();
}

// ============================================================================
// ROLKEUZE
// ============================================================================

function selectRole(role) {
    gameState.currentRole = role;

    if (role === 'papa') {
        goToScreen('screen-papa-chess');
    } else if (role === 'mama') {
        goToScreen('screen-mama-psychology');
    }
}

// ============================================================================
// PAPA'S PUZZELS
// ============================================================================

// SCHAAKPUZZEL
const CORRECT_CHESS_ANSWERS = ['Qh5', 'qh5', 'QH5'];

function checkChessAnswer() {
    const input = document.getElementById('chess-answer').value.trim();
    const feedback = document.getElementById('chess-feedback');

    if (CORRECT_CHESS_ANSWERS.includes(input)) {
        gameState.papa.chessCompleted = true;
        gameState.papa.chessDigit = 5;  // De eerste digit voor Papa
        feedback.textContent = '✓ Correct! Je hebt het eerste cijfer gevonden: 5';
        feedback.style.display = 'block';
        feedback.style.color = '#28a745';

        setTimeout(() => {
            goToScreen('screen-papa-math');
        }, 1500);
    } else {
        feedback.textContent = '✗ Dit is niet correct. Probeer opnieuw!';
        feedback.style.display = 'block';
        feedback.style.color = '#dc3545';
    }

    saveGameState();
}

function showChessHint(hintNum) {
    gameState.papa.chessHints = Math.max(gameState.papa.chessHints, hintNum);
    const hints = [
        'Een dame kan krachtig inzetten op h5.',
        'De witte dame controleert veel velden. Zoek een schaakmat in twee zetten.'
    ];

    if (hintNum <= hints.length) {
        alert('💡 HINT ' + hintNum + ':\n\n' + hints[hintNum - 1]);
    }

    saveGameState();
}

// WISKUNDEPROBLEEM
function checkMathAnswer() {
    const input = parseInt(document.getElementById('math-answer').value);
    const feedback = document.getElementById('math-feedback');
    const correctAnswer = 15;  // 2+7+6 = 15, 9+5+1 = 15, 4+3+8 = 15

    if (input === correctAnswer) {
        gameState.papa.mathCompleted = true;
        gameState.papa.mathDigit = 1;  // De tweede digit voor Papa
        feedback.textContent = '✓ Correct! Je hebt het tweede cijfer gevonden: 1';
        feedback.style.display = 'block';
        feedback.style.color = '#28a745';

        setTimeout(() => {
            checkIfBothComplete();
        }, 1500);
    } else {
        feedback.textContent = '✗ Dit is niet correct. Probeer opnieuw!';
        feedback.style.display = 'block';
        feedback.style.color = '#dc3545';
    }

    saveGameState();
}

function showMathHint(hintNum) {
    gameState.papa.mathHints = Math.max(gameState.papa.mathHints, hintNum);
    const hints = [
        'Tel een volledige rij op. Bijvoorbeeld: 2 + 7 + 6 = ?',
        'Alle rijen en kolommen zijn hetzelfde. De magische constante is 15.'
    ];

    if (hintNum <= hints.length) {
        alert('💡 HINT ' + hintNum + ':\n\n' + hints[hintNum - 1]);
    }

    saveGameState();
}

// ============================================================================
// MAMA'S PUZZELS
// ============================================================================

// PSYCHOLOGY PUZZEL
function checkPsychologyAnswer(code) {
    const correctCode = '7';  // ZORG = 7

    if (code === correctCode) {
        gameState.mama.psychologyCompleted = true;
        gameState.mama.psychologyDigit = 7;  // De eerste digit voor Mama
        
        const feedback = document.getElementById('psychology-feedback');
        feedback.textContent = '✓ Correct! Je hebt het eerste cijfer gevonden: 7';
        feedback.style.display = 'block';
        feedback.style.color = '#28a745';

        setTimeout(() => {
            goToScreen('screen-mama-cooking');
        }, 1500);
    } else {
        const feedback = document.getElementById('psychology-feedback');
        feedback.textContent = '✗ Dit is niet correct. Probeer opnieuw!';
        feedback.style.display = 'block';
        feedback.style.color = '#dc3545';
    }

    saveGameState();
}

function showPsychologyHint(hintNum) {
    gameState.mama.psychologyHints = Math.max(gameState.mama.psychologyHints, hintNum);
    const hints = [
        '"Voorzichtig" gedrag lijkt op voorzichtigheid, maar in psychologie is dit verwant aan zorg.',
        'Voorzichtig gedrag wordt in psychologie meestal beloond met ZORG (code 7).'
    ];

    if (hintNum <= hints.length) {
        alert('💡 HINT ' + hintNum + ':\n\n' + hints[hintNum - 1]);
    }

    saveGameState();
}

// KOOKPUZZEL
function checkCookingAnswer() {
    const input = parseInt(document.getElementById('cooking-answer').value);
    const feedback = document.getElementById('cooking-feedback');
    
    // Speculaas: 12
    // Chocoladeletters: 3 × 4 = 12
    // Mandarijnen: 20
    // Boeken: 2
    // TOTAAL: 12 + 12 + 20 + 2 = 46
    const correctAnswer = 46;

    if (input === correctAnswer) {
        gameState.mama.cookingCompleted = true;
        gameState.mama.cookingDigit = 4;  // De tweede digit voor Mama (eerste digit van 46)
        feedback.textContent = '✓ Correct! Je hebt het tweede cijfer gevonden: 4';
        feedback.style.display = 'block';
        feedback.style.color = '#28a745';

        setTimeout(() => {
            checkIfBothComplete();
        }, 1500);
    } else {
        feedback.textContent = '✗ Dit is niet correct. Probeer opnieuw!';
        feedback.style.display = 'block';
        feedback.style.color = '#dc3545';
    }

    saveGameState();
}

function showCookingHint(hintNum) {
    gameState.mama.cookingHints = Math.max(gameState.mama.cookingHints, hintNum);
    const hints = [
        'Tel elk ingrediënt apart: 12 + (3×4) + 20 + 2',
        'Speculaas: 12, Chocoladeletters: 12, Mandarijnen: 20, Boeken: 2. Totaal: 12+12+20+2 = 46'
    ];

    if (hintNum <= hints.length) {
        alert('💡 HINT ' + hintNum + ':\n\n' + hints[hintNum - 1]);
    }

    saveGameState();
}

// ============================================================================
// CONTROLE VOLTOOIING
// ============================================================================

function checkIfBothComplete() {
    const papaComplete = gameState.papa.chessCompleted && gameState.papa.mathCompleted;
    const mamaComplete = gameState.mama.psychologyCompleted && gameState.mama.cookingCompleted;

    if (papaComplete && mamaComplete) {
        // Beide zijn klaar, ga naar finale
        setTimeout(() => {
            goToScreen('screen-finale');
            updateDisplay();
        }, 500);
    } else if (gameState.currentRole === 'papa' && papaComplete) {
        // Papa is klaar, laat weten dat hij klaar is
        alert('Papa is klaar! Laat Mama nu haar puzzels oplossen.');
        goToScreen('screen-role-select');
    } else if (gameState.currentRole === 'mama' && mamaComplete) {
        // Mama is klaar, laat weten dat ze klaar is
        alert('Mama is klaar! Laat Papa nu zijn puzzels oplossen.');
        goToScreen('screen-role-select');
    }
}

// ============================================================================
// FINALE - CODE INVOEREN
// ============================================================================

function updateDisplay() {
    // Update Papa's digits
    if (gameState.papa.chessDigit !== null && gameState.papa.mathDigit !== null) {
        document.getElementById('papa-digits').textContent = 
            gameState.papa.chessDigit + '' + gameState.papa.mathDigit;
    }

    // Update Mama's digits
    if (gameState.mama.psychologyDigit !== null && gameState.mama.cookingDigit !== null) {
        document.getElementById('mama-digits').textContent = 
            gameState.mama.psychologyDigit + '' + gameState.mama.cookingDigit;
    }
}

function checkFinalCode() {
    const input = document.getElementById('final-code').value.trim();
    const feedback = document.getElementById('finale-feedback');

    // De correcte code is samengesteld uit:
    // Papa: 51 (5 + 1)
    // Mama: 74 (7 + 4)
    // Totaal: 5174
    const correctCode = '5174';

    if (input === correctCode) {
        gameState.gameCompleted = true;
        saveGameState();
        
        document.getElementById('victory-code').textContent = correctCode;
        goToScreen('screen-victory');
    } else {
        feedback.textContent = '✗ Dit is niet de juiste code. Controleer de cijfers van Papa en Mama.';
        feedback.style.display = 'block';
        feedback.style.color = '#dc3545';
    }
}

// ============================================================================
// VOORTGANGSBALK
// ============================================================================

function updateProgressBar() {
    const papaProgress = (gameState.papa.chessCompleted ? 1 : 0) + 
                        (gameState.papa.mathCompleted ? 1 : 0);
    const mamaProgress = (gameState.mama.psychologyCompleted ? 1 : 0) + 
                        (gameState.mama.cookingCompleted ? 1 : 0);
    
    const totalProgress = papaProgress + mamaProgress;
    const percentage = (totalProgress / 4) * 100;

    const fillElement = document.querySelector('.progress-fill');
    if (fillElement) {
        fillElement.style.width = percentage + '%';
    }

    const textElement = document.querySelector('.progress-text');
    if (textElement) {
        textElement.textContent = totalProgress + ' / 4 puzzels opgelost';
    }
}

// ============================================================================
// RESET
// ============================================================================

function resetGame() {
    if (confirm('Wil je het spel echt opnieuw starten?')) {
        localStorage.removeItem('sinterklaasGameState');
        
        gameState.currentScreen = 'screen-intro';
        gameState.currentRole = null;
        gameState.papa = {
            chessCompleted: false,
            chessDigit: null,
            mathCompleted: false,
            mathDigit: null,
            chessHints: 0,
            mathHints: 0
        };
        gameState.mama = {
            psychologyCompleted: false,
            psychologyDigit: null,
            cookingCompleted: false,
            cookingDigit: null,
            psychologyHints: 0,
            cookingHints: 0
        };
        gameState.gameCompleted = false;

        location.reload();
    }
}

// ============================================================================
// INITIALISATIE
// ============================================================================

document.addEventListener('DOMContentLoaded', function() {
    loadGameState();
});
