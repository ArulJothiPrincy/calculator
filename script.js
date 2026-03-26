// Basic operations
function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a * b;
}

function divide(a, b) {
  if (b === 0) return "😏 Can't divide by 0!";
  return a / b;
}

// Operate function
function operate(operator, a, b) {
  a = Number(a);
  b = Number(b);

  switch (operator) {
    case "+": return add(a, b);
    case "-": return subtract(a, b);
    case "*": return multiply(a, b);
    case "/": return divide(a, b);
    default: return null;
  }
}

// Variables
let firstNumber = "";
let secondNumber = "";
let operator = "";
let shouldResetDisplay = false;

const display = document.getElementById("display");

// Update display
function updateDisplay(value) {
  display.textContent = value;
}

// Round result
function roundResult(num) {
  if (typeof num === "string") return num;
  return Math.round(num * 1000) / 1000;
}

// Number buttons
document.querySelectorAll(".number").forEach(button => {
  button.addEventListener("click", () => {
    if (shouldResetDisplay) {
      updateDisplay("");
      shouldResetDisplay = false;
    }
    if (display.textContent === "0") updateDisplay("");
    updateDisplay(display.textContent + button.textContent);
  });
});

// Operator buttons
document.querySelectorAll(".operator").forEach(button => {
  button.addEventListener("click", () => {
    if (display.textContent === "") return;

    if (firstNumber !== "") {
      secondNumber = display.textContent;
      let result = operate(operator, firstNumber, secondNumber);
      updateDisplay(roundResult(result));
      firstNumber = result;
    } else {
      firstNumber = display.textContent;
    }

    operator = button.textContent;
    shouldResetDisplay = true;
  });
});

// Equals button
document.getElementById("equals").addEventListener("click", () => {
  if (firstNumber === "" || operator === "") return;

  secondNumber = display.textContent;
  let result = operate(operator, firstNumber, secondNumber);

  updateDisplay(roundResult(result));

  firstNumber = result;
  operator = "";
  shouldResetDisplay = true;
});

// Clear button
document.querySelector(".clear").addEventListener("click", () => {
  firstNumber = "";
  secondNumber = "";
  operator = "";
  updateDisplay("0");
});

// Decimal button
document.getElementById("decimal").addEventListener("click", () => {
  if (!display.textContent.includes(".")) {
    updateDisplay(display.textContent + ".");
  }
});

// Backspace
document.getElementById("backspace").addEventListener("click", () => {
  updateDisplay(display.textContent.slice(0, -1) || "0");
});

// Keyboard support
document.addEventListener("keydown", (e) => {
  if (!isNaN(e.key)) {
    document.querySelector(`.number:nth-child(${parseInt(e.key)})`)?.click();
  }

  if (["+", "-", "*", "/"].includes(e.key)) {
    operator = e.key;
  }

  if (e.key === "Enter") {
    document.getElementById("equals").click();
  }

  if (e.key === "Backspace") {
    document.getElementById("backspace").click();
  }

  if (e.key === "Escape") {
    document.querySelector(".clear").click();
  }
});