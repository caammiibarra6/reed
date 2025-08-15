document.addEventListener('DOMContentLoaded', function () {
    const display = document.getElementById('display');
    const buttons = document.querySelectorAll('.btn');
    let currentInput = '0';
    let operator = null;
    let previousInput = null;
    let shouldResetDisplay = false;

    // Función para actualizar el contenido de la pantalla
    const updateDisplay = () => {
        display.textContent = currentInput;
    };

    // Función para manejar el cálculo
    const calculate = () => {
        let result;
        const prev = parseFloat(previousInput);
        const current = parseFloat(currentInput);

        if (isNaN(prev) || isNaN(current)) return;

        switch (operator) {
            case '+':
                result = prev + current;
                break;
            case '-':
                result = prev - current;
                break;
            case '*':
                result = prev * current;
                break;
            case '/':
                if (current === 0) {
                    result = 'Error';
                } else {
                    result = prev / current;
                }
                break;
            case '%':
                 result = prev % current;
                 break;
            default:
                return;
        }
        currentInput = result.toString();
        operator = null;
        previousInput = null;
        shouldResetDisplay = true;
    };

    // Event listener para todos los botones
    buttons.forEach(button => {
        button.addEventListener('click', () => {
            const value = button.dataset.value;

            // Manejo de números y punto decimal
            if (!isNaN(value) || value === '.') {
                if (shouldResetDisplay || currentInput === '0' && value !== '.') {
                    currentInput = '';
                    shouldResetDisplay = false;
                }
                if (value === '.' && currentInput.includes('.')) return; // Evita múltiples puntos
                currentInput += value;
            }

            // Manejo de operadores
            if (['+', '-', '*', '/', '%'].includes(value)) {
                if (operator !== null) {
                    calculate();
                }
                operator = value;
                previousInput = currentInput;
                shouldResetDisplay = true;
            }

            // Manejo de otros botones (AC, DEL, =)
            switch (value) {
                case '=':
                    if (operator === null || previousInput === null) return;
                    calculate();
                    break;
                case 'AC':
                    currentInput = '0';
                    operator = null;
                    previousInput = null;
                    break;
                case 'DEL':
                    if (currentInput.length > 1) {
                        currentInput = currentInput.slice(0, -1);
                    } else {
                        currentInput = '0';
                    }
                    break;
            }
            updateDisplay();
        });
    });

    updateDisplay();
});