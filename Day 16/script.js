let currentExpression = '';
const currentDisplay = document.getElementById('current-operand');
const previousDisplay = document.getElementById('previous-operand');
const historyList = document.getElementById('history-list');

// Scientific এবং History বাটন টগল
document.getElementById('toggle-sci').addEventListener('click', () => {
    document.getElementById('sci-buttons').classList.toggle('hidden');
});

document.getElementById('toggle-history').addEventListener('click', () => {
    document.getElementById('history-panel').classList.toggle('hidden');
});

function updateDisplay() {
    currentDisplay.innerText = currentExpression || '0';
}

function appendNumber(num) {
    // একাধিক দশমিক (.) প্রতিরোধ করা
    const parts = currentExpression.split(/[\+\-\×\÷\^\%\(\)]/);
    const lastPart = parts[parts.length - 1];
    if (num === '.' && lastPart.includes('.')) return;

    currentExpression += num;
    updateDisplay();
}

function appendOperator(op) {
    if (currentExpression === '' && op !== '-' && op !== '(') return;
    const lastChar = currentExpression.slice(-1);
    if (['+', '-', '×', '÷', '^', '%'].includes(lastChar)) {
        currentExpression = currentExpression.slice(0, -1) + op;
    } else {
        currentExpression += op;
    }
    updateDisplay();
}

function appendFunction(func) {
    currentExpression += func;
    updateDisplay();
}

function appendConstant(constant) {
    currentExpression += constant;
    updateDisplay();
}

function clearAll() {
    currentExpression = '';
    previousDisplay.innerText = '';
    updateDisplay();
}

function deleteLast() {
    currentExpression = currentExpression.slice(0, -1);
    updateDisplay();
}

function calculate() {
    if (!currentExpression) return;

    try {
        let expressionToEval = currentExpression
            .replace(/×/g, '*')
            .replace(/÷/g, '/')
            .replace(/\^/g, '**')
            .replace(/π/g, 'Math.PI')
            .replace(/√\(/g, 'Math.sqrt(')
            .replace(/sin\(/g, 'Math.sin((Math.PI/180)*')
            .replace(/cos\(/g, 'Math.cos((Math.PI/180)*')
            .replace(/tan\(/g, 'Math.tan((Math.PI/180)*');

        // ব্র্যাকেট ব্যালেন্স করা (যদি ক্লোজিং ব্র্যাকেট কম থাকে)
        const openBrackets = (expressionToEval.match(/\(/g) || []).length;
        const closeBrackets = (expressionToEval.match(/\)/g) || []).length;
        if (openBrackets > closeBrackets) {
            expressionToEval += ')'.repeat(openBrackets - closeBrackets);
        }

        const result = eval(expressionToEval);
        const formattedResult = Number.isInteger(result) ? result : parseFloat(result.toFixed(8));

        addToHistory(currentExpression, formattedResult);
        previousDisplay.innerText = currentExpression + ' =';
        currentExpression = formattedResult.toString();
        updateDisplay();
    } catch (error) {
        currentDisplay.innerText = 'Error';
        currentExpression = '';
    }
}

function addToHistory(expression, result) {
    const li = document.createElement('li');
    li.innerHTML = `<div style="color:#8888aa; font-size:0.8rem;">${expression}</div>
                    <div style="color:#0be881; font-weight:bold;">= ${result}</div>`;
    li.onclick = () => {
        currentExpression = result.toString();
        updateDisplay();
    };
    historyList.prepend(li);
}

function clearHistory() {
    historyList.innerHTML = '';
}

// কীবোর্ড সাপোর্ট
document.addEventListener('keydown', (e) => {
    if ((e.key >= '0' && e.key <= '9') || e.key === '.') {
        appendNumber(e.key);
    } else if (e.key === '+' || e.key === '-' || e.key === '%') {
        appendOperator(e.key);
    } else if (e.key === '*') {
        appendOperator('×');
    } else if (e.key === '/') {
        e.preventDefault();
        appendOperator('÷');
    } else if (e.key === 'Enter' || e.key === '=') {
        e.preventDefault();
        calculate();
    } else if (e.key === 'Backspace') {
        deleteLast();
    } else if (e.key === 'Escape') {
        clearAll();
    }
});