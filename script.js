// ============================================================================
// SINTERKLAAS ESCAPE ROOM - JAVASCRIPT
// ============================================================================

// CONFIGURATIE - Wijzig hier de verstopplaats van je fysieke brief!
const FINAL_LOCATION = "De kist van bloemen";

// GAME STATE
const gameState = {
    currentScreen: 'screen-intro',
    progress: 0,
    task1Completed: false,
    task2Completed: false,
    task3Completed: false,
    task2Solution: null,
    hints: {
        task1: []
    },
    task1Role: null,  // 'A' of 'B'
    task2Role: null   // 'A' of 'B'
};

// LAAD GAME STATE UIT LOCALSTORAGE
function loadGameState() {
    const saved = localStorage.getItem('sinterklaasGameState');
    if (saved) {
        const state = JSON.parse(saved);
        Object.assign(gameState, state);
        goToScreen(gameState.currentScreen, false);
        updateProgressBar();
    }
}

// SLAAG GAME STATE OP IN LOCALSTORAGE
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
        
        // Scroll naar boven
        window.scrollTo(0, 0);

        // Als dit het finale locatie scherm is, trigger de animatie
        if (screenId === 'screen-final-location') {
            setTimeout(() => {
                revealFinalLocation();
            }, 500);
        }

        // Update rolverdeling knoppen als we naar rolverdeling gaan
        if (screenId === 'screen-task1-setup') {
            setTimeout(() => updateTask1RoleButtons(), 100);
        } else if (screenId === 'screen-task2-setup') {
            setTimeout(() => updateTask2RoleButtons(), 100);
        }
    }

    if (saveState) {
        saveGameState();
    }
}

// ============================================================================
// VOORTGANGSBALK
// ============================================================================

function updateProgressBar() {
    // Bepaal huidigeProgress
    let progress = 0;
    let stage = '';

    if (gameState.currentScreen === 'screen-intro') {
        progress = 5;
        stage = 'Start';
    } else if (gameState.currentScreen === 'screen-briefing') {
        progress = 10;
        stage = 'Briefing';
    } else if (['screen-task1-setup', 'screen-task1-a', 'screen-task1-b', 'screen-task1-solve'].includes(gameState.currentScreen)) {
        progress = gameState.task1Completed ? 35 : 15 + Math.min(20, gameState.progress);
        stage = `Opdracht 1 (${gameState.task1Completed ? 'Voltooid' : 'Bezig'})`;
    } else if (['screen-task2-setup', 'screen-task2-a', 'screen-task2-b', 'screen-task2-solve'].includes(gameState.currentScreen)) {
        progress = gameState.task2Completed ? 65 : 35 + Math.min(30, gameState.progress);
        stage = `Opdracht 2 (${gameState.task2Completed ? 'Voltooid' : 'Bezig'})`;
    } else if (gameState.currentScreen === 'screen-task3') {
        progress = gameState.task3Completed ? 100 : 65 + Math.min(25, gameState.progress);
        stage = `Opdracht 3 (${gameState.task3Completed ? 'Voltooid' : 'Bezig'})`;
    } else if (['screen-final-location', 'screen-finale'].includes(gameState.currentScreen)) {
        progress = 100;
        stage = 'Voltooid! 🎉';
    }

    gameState.progress = progress;

    const progressFill = document.querySelector('.progress-fill');
    const progressText = document.querySelector('.progress-text');

    if (progressFill) {
        progressFill.style.width = progress + '%';
    }
    if (progressText) {
        progressText.textContent = `${stage} (${progress}%)`;
    }

    saveGameState();
}

// ============================================================================
// OPDRACHT 1: CAESAR CIPHER
// ============================================================================

function selectTask1Role(role) {
    // Check of deze rol al gekozen is IN DEZE SESSIE
    if (gameState.task1Role === role) {
        // Reeds deze rol gekozen, start gewoon de taak
        startTask1(role);
        return;
    }
    
    // Check of ANDERE rol al gekozen is
    if (gameState.task1Role !== null && gameState.task1Role !== role) {
        // Andere rol is al gekozen - deze speler moet die rol nemen
        const correctRole = gameState.task1Role === 'A' ? 'B' : 'A';
        
        // Toon foutmelding
        const feedback = document.getElementById('task1-role-feedback');
        if (feedback) {
            feedback.style.display = 'block';
            feedback.style.color = '#ff6b6b';
            feedback.style.padding = '15px';
            feedback.style.marginBottom = '20px';
            feedback.style.backgroundColor = 'rgba(255, 107, 107, 0.1)';
            feedback.style.border = '2px solid #ff6b6b';
            feedback.textContent = `❌ FOUT! Rol ${gameState.task1Role} is al gekozen! Jij moet Rol ${correctRole} nemen.`;
            
            // Verberg na 3 seconden
            setTimeout(() => {
                feedback.style.display = 'none';
            }, 3000);
        }
        return;
    }
    
    // Registreer de rol (eerste keer)
    gameState.task1Role = role;
    saveGameState();
    
    // Update alle knoppen
    updateTask1RoleButtons();
    
    // Start de taak
    startTask1(role);
}

function updateTask1RoleButtons() {
    const btnA = document.getElementById('btn-task1-role-a');
    const btnB = document.getElementById('btn-task1-role-b');
    
    if (!btnA || !btnB) return;
    
    if (gameState.task1Role === 'A') {
        // Rol A is gekozen - disable A, enable B
        btnA.disabled = true;
        btnA.style.opacity = '0.4';
        btnA.style.cursor = 'not-allowed';
        btnA.style.backgroundColor = '#666';
        btnA.classList.add('disabled');
        
        btnB.disabled = false;
        btnB.style.opacity = '1';
        btnB.style.cursor = 'pointer';
        btnB.classList.remove('disabled');
    } else if (gameState.task1Role === 'B') {
        // Rol B is gekozen - disable B, enable A
        btnB.disabled = true;
        btnB.style.opacity = '0.4';
        btnB.style.cursor = 'not-allowed';
        btnB.style.backgroundColor = '#666';
        btnB.classList.add('disabled');
        
        btnA.disabled = false;
        btnA.style.opacity = '1';
        btnA.style.cursor = 'pointer';
        btnA.classList.remove('disabled');
    } else {
        // Geen rol gekozen - beide enabled
        btnA.disabled = false;
        btnB.disabled = false;
        btnA.style.opacity = '1';
        btnB.style.opacity = '1';
        btnA.style.cursor = 'pointer';
        btnB.style.cursor = 'pointer';
        btnA.classList.remove('disabled');
        btnB.classList.remove('disabled');
    }
}

function startTask1(role) {
    if (role === 'A') {
        goToScreen('screen-task1-a');
    } else {
        goToScreen('screen-task1-b');
    }
    updateProgressBar();
}

function checkTask1Answer() {
    const userAnswer = document.getElementById('task1-answer').value;
    const cleanAnswer = userAnswer.toUpperCase().replace(/[^A-Z ]/g, '').trim();
    const correctAnswer = 'GA VERDER NAAR DE RODE KLUIS';

    const feedback = document.getElementById('task1-feedback');

    if (cleanAnswer === correctAnswer) {
        feedback.classList.add('show', 'success');
        feedback.textContent = '✓ Goed! Je hebt de code gelezen. Naar opdracht 2...';
        gameState.task1Completed = true;
        updateProgressBar();
        saveGameState();

        setTimeout(() => {
            goToScreen('screen-task2-setup');
        }, 2000);
    } else {
        feedback.classList.add('show', 'error');
        feedback.textContent = '✗ Dit is niet goed. Probeer opnieuw.';
    }
}

function showTask1Hint(hintNum) {
    const feedback = document.getElementById('task1-feedback');

    if (hintNum === 1) {
        feedback.classList.add('show');
        feedback.classList.remove('error', 'success');
        feedback.textContent = '💡 Hint 1: Kijk naar "JD" - slechts 2 letters. Wat zouden ze kunnen zijn als je 3 teruggaat?';
    } else if (hintNum === 2) {
        feedback.classList.add('show');
        feedback.classList.remove('error', 'success');
        feedback.textContent = '💡 Hint 2: "GA" zijn de eerste twee letters. J → G is 3 stappen terug in het alfabet.';
    }
}

// ============================================================================
// OPDRACHT 2: LOGISCHE PUZZEL
// ============================================================================

// Juiste oplossing
const correctSolution = {
    piet: { time: '18:00', item: 'chocolade' },
    noor: { time: '18:30', item: 'boek' },
    klaas: { time: '19:00', item: 'mandarijn' },
    mina: { time: '19:30', item: 'speculaas' }
};

function selectTask2Role(role) {
    // Check of deze rol al gekozen is IN DEZE SESSIE
    if (gameState.task2Role === role) {
        // Reeds deze rol gekozen, start gewoon de taak
        startTask2(role);
        return;
    }
    
    // Check of ANDERE rol al gekozen is
    if (gameState.task2Role !== null && gameState.task2Role !== role) {
        // Andere rol is al gekozen - deze speler moet die rol nemen
        const correctRole = gameState.task2Role === 'A' ? 'B' : 'A';
        
        // Toon foutmelding
        const feedback = document.getElementById('task2-role-feedback');
        if (feedback) {
            feedback.style.display = 'block';
            feedback.style.color = '#ff6b6b';
            feedback.style.padding = '15px';
            feedback.style.marginBottom = '20px';
            feedback.style.backgroundColor = 'rgba(255, 107, 107, 0.1)';
            feedback.style.border = '2px solid #ff6b6b';
            feedback.textContent = `❌ FOUT! Rol ${gameState.task2Role} is al gekozen! Jij moet Rol ${correctRole} nemen.`;
            
            // Verberg na 3 seconden
            setTimeout(() => {
                feedback.style.display = 'none';
            }, 3000);
        }
        return;
    }
    
    // Registreer de rol (eerste keer)
    gameState.task2Role = role;
    saveGameState();
    
    // Update alle knoppen
    updateTask2RoleButtons();
    
    // Start de taak
    startTask2(role);
}

function updateTask2RoleButtons() {
    const btnA = document.getElementById('btn-task2-role-a');
    const btnB = document.getElementById('btn-task2-role-b');
    
    if (!btnA || !btnB) return;
    
    if (gameState.task2Role === 'A') {
        // Rol A is gekozen - disable A, enable B
        btnA.disabled = true;
        btnA.style.opacity = '0.4';
        btnA.style.cursor = 'not-allowed';
        btnA.style.backgroundColor = '#666';
        btnA.classList.add('disabled');
        
        btnB.disabled = false;
        btnB.style.opacity = '1';
        btnB.style.cursor = 'pointer';
        btnB.classList.remove('disabled');
    } else if (gameState.task2Role === 'B') {
        // Rol B is gekozen - disable B, enable A
        btnB.disabled = true;
        btnB.style.opacity = '0.4';
        btnB.style.cursor = 'not-allowed';
        btnB.style.backgroundColor = '#666';
        btnB.classList.add('disabled');
        
        btnA.disabled = false;
        btnA.style.opacity = '1';
        btnA.style.cursor = 'pointer';
        btnA.classList.remove('disabled');
    } else {
        // Geen rol gekozen - beide enabled
        btnA.disabled = false;
        btnB.disabled = false;
        btnA.style.opacity = '1';
        btnB.style.opacity = '1';
        btnA.style.cursor = 'pointer';
        btnB.style.cursor = 'pointer';
        btnA.classList.remove('disabled');
        btnB.classList.remove('disabled');
    }
}

function startTask2(role) {
    if (role === 'A') {
        goToScreen('screen-task2-a');
    } else {
        goToScreen('screen-task2-b');
    }
    updateProgressBar();
}

function checkTask2Answer() {
    const solution = {
        piet: {
            time: document.getElementById('piet-time').value,
            item: document.getElementById('piet-item').value
        },
        noor: {
            time: document.getElementById('noor-time').value,
            item: document.getElementById('noor-item').value
        },
        klaas: {
            time: document.getElementById('klaas-time').value,
            item: document.getElementById('klaas-item').value
        },
        mina: {
            time: document.getElementById('mina-time').value,
            item: document.getElementById('mina-item').value
        }
    };

    // Valideer dat alle velden ingevuld zijn
    if (!isTask2AllFilled(solution)) {
        showTask2Feedback('Vul alles in, alsjeblieft.', 'error');
        return;
    }

    // Controleer uniciteit van tijdstippen
    const times = [solution.piet.time, solution.noor.time, solution.klaas.time, solution.mina.time];
    if (new Set(times).size !== 4) {
        showTask2Feedback('Elk tijdstip mag maar eens gebruikt worden.', 'error');
        return;
    }

    // Controleer uniciteit van leveringen
    const items = [solution.piet.item, solution.noor.item, solution.klaas.item, solution.mina.item];
    if (new Set(items).size !== 4) {
        showTask2Feedback('Elke levering mag maar eens gebruikt worden.', 'error');
        return;
    }

    // Controleer tegen alle aanwijzingen
    if (validateTask2Solution(solution)) {
        showTask2Feedback('✓ Goed! Je hebt de puzzel opgelost!', 'success');
        gameState.task2Completed = true;
        gameState.task2Solution = solution;
        updateProgressBar();
        saveGameState();

        setTimeout(() => {
            goToScreen('screen-task3');
        }, 2000);
    } else {
        showTask2Feedback('✗ Dit klopt niet. Controleer de aanwijzingen opnieuw.', 'error');
    }
}

function isTask2AllFilled(solution) {
    return solution.piet.time && solution.piet.item &&
           solution.noor.time && solution.noor.item &&
           solution.klaas.time && solution.klaas.item &&
           solution.mina.time && solution.mina.item;
}

function validateTask2Solution(solution) {
    // Speler A aanwijzingen
    // 1. Piet bracht zijn levering als eerste
    if (solution.piet.time !== '18:00') return false;

    // 2. Noor bracht het boek
    if (solution.noor.item !== 'boek') return false;

    // 3. Klaas bracht de mandarijn
    if (solution.klaas.item !== 'mandarijn') return false;

    // Speler B aanwijzingen
    // 1. Mina bracht haar levering om 19:30
    if (solution.mina.time !== '19:30') return false;

    // 2. De chocolade werd vroeger geleverd dan het boek
    const chocoladeTime = getTimeValue(
        solution.piet.item === 'chocolade' ? solution.piet.time :
        solution.noor.item === 'chocolade' ? solution.noor.time :
        solution.klaas.item === 'chocolade' ? solution.klaas.time :
        solution.mina.time
    );
    const boekTime = getTimeValue(solution.noor.time);
    if (chocoladeTime >= boekTime) return false;

    // 3. Noor bracht haar levering vroeger dan Klaas
    if (getTimeValue(solution.noor.time) >= getTimeValue(solution.klaas.time)) return false;

    return true;
}

function getTimeValue(timeString) {
    const times = { '18:00': 1, '18:30': 2, '19:00': 3, '19:30': 4 };
    return times[timeString] || 0;
}

function showTask2Feedback(message, type) {
    const feedback = document.getElementById('task2-feedback');
    feedback.textContent = message;
    feedback.classList.add('show', type);
    feedback.classList.remove(type === 'success' ? 'error' : 'success');
}

// ============================================================================
// OPDRACHT 3: KLUIS CODE
// ============================================================================

function checkVaultCode() {
    if (!gameState.task2Solution) {
        showVaultFeedback('Maak eerst opdracht 2 af.', 'error');
        return;
    }

    const userCode = document.getElementById('vault-code-input').value;

    // Bereken juiste code
    const correctCode = calculateVaultCode(gameState.task2Solution);

    if (userCode === correctCode) {
        showVaultFeedback('✓ De kluis gaat open!', 'success');
        gameState.task3Completed = true;
        updateProgressBar();
        saveGameState();

        // Animatie en doorgang
        animateVaultOpening(correctCode);

        setTimeout(() => {
            goToScreen('screen-final-location');
        }, 3000);
    } else {
        showVaultFeedback(`✗ Dit is niet goed. Probeer opnieuw.`, 'error');
        
        // Visuele feedback
        document.getElementById('vault-code-input').classList.add('shake');
        setTimeout(() => {
            document.getElementById('vault-code-input').classList.remove('shake');
        }, 500);
    }
}

function calculateVaultCode(solution) {
    // Tijdstippen in volgorde
    const times = ['18:00', '18:30', '19:00', '19:30'];
    
    // Bepaal items in chronologische volgorde
    const itemsInOrder = [];
    for (let time of times) {
        if (solution.piet.time === time) itemsInOrder.push(solution.piet.item);
        if (solution.noor.time === time) itemsInOrder.push(solution.noor.item);
        if (solution.klaas.time === time) itemsInOrder.push(solution.klaas.item);
        if (solution.mina.time === time) itemsInOrder.push(solution.mina.item);
    }

    // Map items naar codes
    const itemCodes = {
        'chocolade': '2',
        'boek': '4',
        'mandarijn': '7',
        'speculaas': '9'
    };

    // Maak code
    let code = '';
    for (let item of itemsInOrder) {
        code += itemCodes[item];
    }

    return code;
}

function showVaultFeedback(message, type) {
    const feedback = document.getElementById('vault-feedback');
    feedback.textContent = message;
    feedback.classList.add('show', type);
    feedback.classList.remove(type === 'success' ? 'error' : 'success');
}

function animateVaultOpening(code) {
    // Update wielen met juiste cijfers
    for (let i = 0; i < code.length; i++) {
        const digit = code[i];
        const wheel = document.getElementById(`wheel-${i + 1}`);
        const label = wheel.querySelector('.wheel-label');
        
        // Spin animatie
        wheel.style.animation = 'none';
        setTimeout(() => {
            wheel.style.animation = `spinWheel 1s ease-out ${i * 0.2}s forwards`;
        }, 10);

        // Update label na animatie
        setTimeout(() => {
            label.textContent = digit;
        }, (i * 200) + 1000);
    }
}

// Onthul de verstopplaats met animatie
function revealFinalLocation() {
    const revealElement = document.getElementById('final-location-reveal');
    if (revealElement) {
        revealElement.classList.add('revealed');
    }
}

// CSS animatie voor wielen
const style = document.createElement('style');
style.textContent = `
    @keyframes spinWheel {
        0% {
            transform: rotateZ(0deg);
            opacity: 1;
        }
        100% {
            transform: rotateZ(360deg);
            opacity: 1;
        }
    }

    .shake {
        animation: shake 0.5s ease-in-out;
    }

    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
        20%, 40%, 60%, 80% { transform: translateX(5px); }
    }
`;
document.head.appendChild(style);

// ============================================================================
// SPEL OPNIEUW STARTEN
// ============================================================================

function resetGame() {
    if (confirm('Wil je het spel echt opnieuw starten? Al je voortgang gaat verloren.')) {
        localStorage.removeItem('sinterklaasGameState');
        
        // Reset game state
        gameState.currentScreen = 'screen-intro';
        gameState.progress = 0;
        gameState.task1Completed = false;
        gameState.task2Completed = false;
        gameState.task3Completed = false;
        gameState.task2Solution = null;
        gameState.hints.task1 = [];
        gameState.task1Role = null;  // Reset rollen!
        gameState.task2Role = null;  // Reset rollen!

        // Wis alle inputs
        document.querySelectorAll('.text-input').forEach(input => {
            input.value = '';
        });
        document.querySelectorAll('.dropdown').forEach(select => {
            select.value = '';
        });
        document.querySelectorAll('.feedback').forEach(fb => {
            fb.classList.remove('show', 'success', 'error');
            fb.textContent = '';
        });

        // Reset rolverdeling knoppen
        updateTask1RoleButtons();
        updateTask2RoleButtons();

        goToScreen('screen-intro', false);
        updateProgressBar();
    }
}

// ============================================================================
// INITIALISATIE
// ============================================================================

document.addEventListener('DOMContentLoaded', () => {
    loadGameState();
    updateProgressBar();

    // Vul de finale locatie in met FINAL_LOCATION variabele
    const locationHint = document.getElementById('location-hint');
    if (locationHint) {
        locationHint.textContent = FINAL_LOCATION;
    }

    // Event listeners voor input velden
    const vaultInput = document.getElementById('vault-code-input');
    if (vaultInput) {
        vaultInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                checkVaultCode();
            }
        });
    }

    // Auto-reveal animatie wanneer het scherm wordt geopend
    setTimeout(() => {
        revealFinalLocation();
    }, 500);
});

// ============================================================================
// VERIFICATIE FUNCTIES (Voor debugging/testing)
// ============================================================================

// Test de puzzle om er zeker van te zijn dat er maar één oplossing is
function verifyPuzzle() {
    console.log('Verifyiing Puzzle...');

    // Mogelijke waarden
    const helpers = ['piet', 'noor', 'klaas', 'mina'];
    const times = ['18:00', '18:30', '19:00', '19:30'];
    const items = ['chocolade', 'boek', 'mandarijn', 'speculaas'];

    let validSolutions = 0;

    // Probeer alle mogelijke combinaties
    function tryAllCombinations(assignment = {}, remainingHelpers = [...helpers]) {
        if (remainingHelpers.length === 0) {
            if (validateTask2Solution(assignment)) {
                validSolutions++;
                console.log('Valid solution found:', assignment);
            }
            return;
        }

        const helper = remainingHelpers[0];
        const remaining = remainingHelpers.slice(1);

        for (let time of times) {
            if (Object.values(assignment).some(a => a?.time === time)) continue;
            
            for (let item of items) {
                if (Object.values(assignment).some(a => a?.item === item)) continue;

                assignment[helper] = { time, item };
                tryAllCombinations(assignment, remaining);
                delete assignment[helper];
            }
        }
    }

    tryAllCombinations();

    console.log(`Total valid solutions: ${validSolutions}`);
    if (validSolutions === 1) {
        console.log('✓ Puzzle is valid: exactly 1 solution found');
    } else {
        console.warn(`✗ Puzzle has ${validSolutions} solutions, expected 1`);
    }

    return validSolutions === 1;
}

// Verificeer Caesar cipher
function verifyCaesar() {
    const encrypted = 'JD YHUGHU QDDU GH URGH NOXLV';
    const decrypted = decryptCaesar(encrypted, 3);
    const expected = 'GA VERDER NAAR DE RODE KLUIS';
    
    console.log('Verifying Caesar Cipher...');
    console.log('Encrypted:', encrypted);
    console.log('Decrypted:', decrypted);
    console.log('Expected:', expected);
    console.log('Valid:', decrypted.toUpperCase().replace(/[^A-Z ]/g, '').trim() === expected);
}

function decryptCaesar(text, shift) {
    return text.split('').map(char => {
        if (!/[a-zA-Z]/.test(char)) return char;
        const start = char === char.toLowerCase() ? 97 : 65;
        return String.fromCharCode((char.charCodeAt(0) - start - shift + 26) % 26 + start);
    }).join('');
}

// Verificeer vault code
function verifyVaultCode() {
    const correctSol = {
        piet: { time: '18:00', item: 'chocolade' },
        noor: { time: '18:30', item: 'boek' },
        klaas: { time: '19:00', item: 'mandarijn' },
        mina: { time: '19:30', item: 'speculaas' }
    };

    const code = calculateVaultCode(correctSol);
    console.log('Verifying Vault Code...');
    console.log('Calculated code:', code);
    console.log('Expected code: 2479');
    console.log('Valid:', code === '2479');
}

// Run verificaties als dev mode
if (window.location.search.includes('dev')) {
    console.log('DEV MODE ENABLED');
    window.verifyPuzzle = verifyPuzzle;
    window.verifyCaesar = verifyCaesar;
    window.verifyVaultCode = verifyVaultCode;
    
    // Auto-run verificaties
    verifyPuzzle();
    verifyCaesar();
    verifyVaultCode();
}
