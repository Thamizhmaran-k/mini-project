createTitle("DOM Calculator");
createDescription("A calculator built using JavaScript DOM manipulation.");
const display = createDisplay();
const calculator = createCalculator();

const buttons = [
  { label: "C", id: "clear" },
  { label: "%", id: "modulus" },
  { label: "/", id: "divide" },
  { label: "*", id: "multiply" },
  { label: "7", id: "7" },
  { label: "8", id: "8" },
  { label: "9", id: "9" },
  { label: "-", id: "subtract" },
  { label: "4", id: "4" },
  { label: "5", id: "5" },
  { label: "6", id: "6" },
  { label: "+", id: "add" },
  { label: "1", id: "1" },
  { label: "2", id: "2" },
  { label: "3", id: "3" },
  { label: "=", id: "equal" },
  { label: "0", id: "0" }
];

let expression = "";

buttons.forEach(btn => {
  const button = document.createElement("button");
  button.textContent = btn.label;
  button.id = btn.id;
  button.className = "btn btn-secondary calc-btn";
  button.addEventListener("click", () => handleInput(btn.label, btn.id));
  calculator.appendChild(button);
});

function createTitle(text) {
  const title = document.createElement("h1");
  title.id = "title";
  title.textContent = text;
  document.body.appendChild(title);
}

function createDescription(text) {
  const desc = document.createElement("p");
  desc.id = "description";
  desc.textContent = text;
  document.body.appendChild(desc);
}

function createDisplay() {
  const input = document.createElement("input");
  input.type = "text";
  input.id = "result";
  input.className = "form-control display";
  input.readOnly = true;
  input.value = "0";
  document.body.appendChild(input);
  return input;
}

function createCalculator() {
  const div = document.createElement("div");
  div.className = "calculator";
  document.body.appendChild(div);
  return div;
}

function handleInput(value, id) {
  if (id === "clear") {
    expression = "";
    display.value = "0";
  } else if (id === "equal") {
    try {
      display.value = eval(expression);
      expression = display.value.toString();
    } catch {
      alert("Invalid Expression");
    }
  } else {
    expression += value;
    display.value = expression;
  }
}

document.addEventListener("keydown", (e) => {
  const allowed = "0123456789";
  if (allowed.includes(e.key)) {
    expression += e.key;
    display.value = expression;
  } else if (e.key === "Enter") {
    try {
      display.value = eval(expression);
      expression = display.value.toString();
    } catch {
      alert("Invalid Expression");
    }
  } else {
    e.preventDefault();
  }
});