
const current = document.getElementById("current");
const previous = document.getElementById("previous");

let firstNumber = null;
let operator = null;
let shouldReset = false;

function updateDisplay(value) {
  current.textContent = value;
}

function calculate() {
  if (firstNumber === null || operator === null) return;

  const secondNumber = Number(current.textContent);
  let result;

  switch (operator) {
    case "+":
      result = firstNumber + secondNumber;
      break;
    case "-":
      result = firstNumber - secondNumber;
      break;
    case "*":
      result = firstNumber * secondNumber;
      break;
    case "/":
      result = secondNumber === 0
        ? "Error"
        : firstNumber / secondNumber;
      break;
  }

  previous.textContent =
    `${firstNumber} ${operator} ${secondNumber} =`;

  updateDisplay(
    typeof result === "number" && Number.isFinite(result)
      ? String(Number(result.toPrecision(12)))
      : String(result)
  );

  firstNumber = null;
  operator = null;
  shouldReset = true;
}

document.querySelector(".buttons").addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;

  if (button.dataset.number !== undefined) {
    const number = button.dataset.number;

    if (shouldReset || current.textContent === "0" ||
        current.textContent === "Error") {
      updateDisplay(number);
      shouldReset = false;
    } else {
      updateDisplay(current.textContent + number);
    }
    return;
  }

  const action = button.dataset.action;
  const op = button.dataset.operator;

  if (action === "clear") {
    updateDisplay("0");
    previous.textContent = "";
    firstNumber = null;
    operator = null;
    shouldReset = false;
  }

  if (action === "delete") {
    if (shouldReset) {
      updateDisplay("0");
      shouldReset = false;
    } else {
      updateDisplay(current.textContent.length > 1
        ? current.textContent.slice(0, -1)
        : "0");
    }
  }

  if (action === "decimal") {
    if (shouldReset || current.textContent === "Error") {
      updateDisplay("0.");
      shouldReset = false;
    } else if (!current.textContent.includes(".")) {
      updateDisplay(current.textContent + ".");
    }
  }

  if (action === "sign" && current.textContent !== "Error") {
    updateDisplay(String(-Number(current.textContent)));
  }

  if (action === "percent" && current.textContent !== "Error") {
    updateDisplay(String(Number(current.textContent) / 100));
  }

  if (op) {
    firstNumber = Number(current.textContent);
    operator = op;
    previous.textContent = `${firstNumber} ${op}`;
    shouldReset = true;
  }

  if (action === "equals") {
    calculate();
  }
});
