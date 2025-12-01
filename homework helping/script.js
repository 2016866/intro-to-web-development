// --- Global DOM Elements ---
const subjectSelect = document.getElementById('subject-select');
const toolContainers = {
    math: document.getElementById('math-solver'),
    flashcards: document.getElementById('flashcard-generator'),
    initial: document.getElementById('initial-message')
};

// --- Subject Switching Logic ---
subjectSelect.addEventListener('change', function() {
    const selectedTool = this.value;
    
    // 1. Hide all tools
    Object.values(toolContainers).forEach(tool => {
        tool.classList.add('hidden');
    });

    // 2. Show the selected tool
    if (toolContainers[selectedTool]) {
        toolContainers[selectedTool].classList.remove('hidden');
    }
});


// =======================================================
// === 1. MATH SOLVER LOGIC (Quadratic Equation) ===
// =======================================================
const inputA = document.getElementById('math-a');
const inputB = document.getElementById('math-b');
const inputC = document.getElementById('math-c');
const solveMathBtn = document.getElementById('solve-math-btn');
const rootsResult = document.getElementById('math-result-roots');
const natureResult = document.getElementById('math-result-nature');

solveMathBtn.addEventListener('click', solveQuadratic);

function solveQuadratic() {
    // This is the same logic as the previous solution, now using the updated IDs
    const a = parseFloat(inputA.value);
    const b = parseFloat(inputB.value);
    const c = parseFloat(inputC.value);

    if (isNaN(a) || isNaN(b) || isNaN(c) || a === 0) {
        rootsResult.textContent = "Error: Enter valid, non-zero 'a' values.";
        natureResult.textContent = "";
        return;
    }

    const D = b * b - 4 * a * c;
    let resultText = "";
    let natureText = `**Discriminant (D):** ${D.toFixed(3)}`;

    if (D > 0) {
        const root1 = (-b + Math.sqrt(D)) / (2 * a);
        const root2 = (-b - Math.sqrt(D)) / (2 * a);
        resultText = `x₁ = ${root1.toFixed(3)}, x₂ = ${root2.toFixed(3)}`;
        natureText += " (Two distinct real roots)";
    } else if (D === 0) {
        const root = -b / (2 * a);
        resultText = `x = ${root.toFixed(3)}`;
        natureText += " (One real, repeated root)";
    } else {
        const realPart = (-b / (2 * a)).toFixed(3);
        const imaginaryPart = (Math.sqrt(-D) / (2 * a)).toFixed(3);
        resultText = `x₁ = ${realPart} + ${imaginaryPart}i, x₂ = ${realPart} - ${imaginaryPart}i`;
        natureText += " (Two complex roots)";
    }

    rootsResult.textContent = resultText;
    natureResult.innerHTML = natureText;
}


// =======================================================
// === 2. STUDY GUIDE / FLASHCARD LOGIC ===
// =======================================================
const studyTopicInput = document.getElementById('study-topic-input');
const generateCardsBtn = document.getElementById('generate-cards-btn');
const flashcardOutput = document.getElementById('flashcard-output');

generateCardsBtn.addEventListener('click', generateFlashcards);

/**
 * Generates flashcards based on text input (Term:Definition).
 */
function generateFlashcards() {
    const text = studyTopicInput.value.trim();
    if (!text) return;

    // Clear previous cards
    flashcardOutput.innerHTML = ''; 

    // Split the input into lines (each line is a card)
    const lines = text.split('\n').filter(line => line.trim() !== '');

    lines.forEach(line => {
        // Split each line by the colon (:) separator
        const parts = line.split(':');
        const term = parts[0].trim();
        const definition = parts.slice(1).join(':').trim(); // Join rest in case definition has colons
        
        if (term && definition) {
            // Create the flashcard element
            const card = document.createElement('div');
            card.classList.add('flashcard');
            
            // Add the content (term visible, definition hidden)
            card.innerHTML = `
                <span class="term"><strong>${term}</strong></span>
                <span class="definition">${definition}</span>
            `;
            
            // Add click handler to flip the card
            card.addEventListener('click', function() {
                this.classList.toggle('flipped');
            });

            flashcardOutput.appendChild(card);
        }
    });

    if (lines.length === 0) {
         flashcardOutput.innerHTML = '<p class="placeholder-text">No valid term:definition pairs found.</p>';
    }
}