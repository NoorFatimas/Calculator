const display = document.getElementById('display');
const buttons = document.querySelectorAll('.btn');

let currentInput = '';
let lastInput = '';
let operators = ['+', '−', '×', '÷'];

// Update display
function updateDisplay() {
    display.value = currentInput || '0';
}

// Perform calculation
function calculate() {
    try {
        let expression = currentInput.replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-');
        let result = eval(expression);
        if (result === Infinity || isNaN(result)) {
            display.value = 'Error';
            currentInput = '';
        } else {
            currentInput = result.toString();
            updateDisplay();
        }
    } catch {
        display.value = 'Error';
        currentInput = '';
    }
}

// Handle button clicks
buttons.forEach(button => {
    button.addEventListener('click', () => {
        const value = button.textContent;

        if (button.classList.contains('number')) {
            currentInput += value;
            updateDisplay();
        } else if (button.classList.contains('operator')) {
            if (currentInput && !operators.includes(lastInput)) {
                currentInput += value;
            }
        } else if (button.classList.contains('clear')) {
            currentInput = '';
            updateDisplay();
        } else if (button.classList.contains('delete')) {
            currentInput = currentInput.slice(0, -1);
            updateDisplay();
        } else if (button.classList.contains('equal')) {
            calculate();
        }

        lastInput = value;
    });
});

// Keyboard support
document.addEventListener('keydown', e => {
    if ((e.key >= '0' && e.key <= '9') || e.key === '.') {
        currentInput += e.key;
        updateDisplay();
    } else if (['+', '-', '*', '/'].includes(e.key)) {
        const op = e.key === '*' ? '×' : e.key === '/' ? '÷' : e.key === '-' ? '−' : '+';
        if (currentInput && !operators.includes(lastInput)) {
            currentInput += op;
            updateDisplay();
        }
    } else if (e.key === 'Enter') {
        calculate();
    } else if (e.key === 'Backspace') {
        currentInput = currentInput.slice(0, -1);
        updateDisplay();
    } else if (e.key === 'Escape') {
        currentInput = '';
        updateDisplay();
    }

    lastInput = e.key;
});