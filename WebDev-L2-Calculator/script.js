let currentInput = "0";
let previousInput = "";
let operator = null;
let shouldReset = false;
const result = document.getElementById("result");
const previous = document.getElementById("previous");
function updateDisplay() {
    result.value = currentInput;
}
function enterNumber(number) {
    if (currentInput === "Error") {
        currentInput = "0";
    }
    if (shouldReset) {
        currentInput = "0";
        shouldReset = false;
    }
    if (number === "." && currentInput.includes(".")) {
        return;
    }
    if (currentInput === "0" && number !== ".") {
        currentInput = number;
    } 
    else {
        currentInput += number;
    }
    updateDisplay();
}
function chooseOperator(selectedOperator) {
    if (currentInput === "Error") return;
    if (operator !== null && !shouldReset) {
        calculate();
    }
    previousInput = currentInput;
    operator = selectedOperator;
    shouldReset = true;
    previous.textContent = previousInput + " " + selectedOperator;
}
function calculate() {
    if (operator === null || shouldReset) {
        return;
    }
    let firstNumber = parseFloat(previousInput);
    let secondNumber = parseFloat(currentInput);
    let answer;
    switch (operator) {
        case "+":
            answer = firstNumber + secondNumber;
            break;
        case "-":
            answer = firstNumber - secondNumber;
            break;
        case "*":
            answer = firstNumber * secondNumber;
            break;
        case "/":
            if (secondNumber === 0) {
                currentInput = "Error";
                previous.textContent = "Cannot divide by zero";
                operator = null;
                previousInput = "";
                shouldReset = true;
                updateDisplay();
                return;
            }
            answer = firstNumber / secondNumber;
            break;
    }
    currentInput = String(
        parseFloat(answer.toPrecision(12))
    );
    previous.textContent = "";
    operator = null;
    previousInput = "";
    shouldReset = true;
    updateDisplay();
}
function clearCalculator() {
    currentInput = "0";
    previousInput = "";
    operator = null;
    shouldReset = false;
    previous.textContent = "";
    updateDisplay();
}
function deleteNumber() {
    if (currentInput === "Error" || shouldReset) {
        currentInput = "0";
        shouldReset = false;
    } else if (currentInput.length > 1) {
        currentInput = currentInput.slice(0, -1);
    } else {
        currentInput = "0";
    }
    updateDisplay();
}
document.querySelectorAll(".number").forEach(button => {
    button.addEventListener("click", function() {
        let value = this.getAttribute("data-value");
        if(value===null) {
            value=this.textContent.trim();
        }
        enterNumber(value);
    });
});
document.querySelectorAll(".operator").forEach(button => {
    button.addEventListener("click", () => {
        chooseOperator(button.dataset.value);
    });
});
document.querySelector(".equals").addEventListener("click", calculate);
document.querySelector(".clear").addEventListener("click", clearCalculator);
document.querySelector(".delete").addEventListener("click", deleteNumber);
// Keyboard support
document.addEventListener("keydown", function(event) {
    const key = event.key;

    // Number and decimal input
    if ((key >= "0" && key <= "9") || key === ".") {
        enterNumber(key);
    }

    // Operators
    else if (key === "+") {
        chooseOperator("+");
    }
    else if (key === "-") {
        chooseOperator("-");
    }
    else if (key === "*") {
        chooseOperator("*");
    }
    else if (key === "/") {
        event.preventDefault();
        chooseOperator("/");
    }

    // Calculate result using Enter or =
    else if (key === "Enter" || key === "=") {
        event.preventDefault();
        calculate();
    }

    // Clear calculator using Escape
    else if (key === "Escape") {
        clearCalculator();
    }

    // Delete last digit using Backspace
    else if (key === "Backspace") {
        deleteNumber();
    }
});