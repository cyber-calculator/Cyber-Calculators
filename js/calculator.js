class Calculator {
  constructor(prev, curr) {
    this.prev = prev;
    this.curr = curr;
    this.clear();
  }

  clear() {
    this.currentValue = "";
    this.previousValue = "";
    this.operation = null;
  }

  delete() {
    this.currentValue = this.currentValue.slice(0, -1);
  }

  append(num) {
    if (num === "." && this.currentValue.includes(".")) return;
    this.currentValue += num;
  }

  choose(op) {
    if (!this.currentValue) return;
    if (this.previousValue) this.compute();
    this.operation = op;
    this.previousValue = this.currentValue;
    this.currentValue = "";
  }

  compute() {
    let result;
    const prev = parseFloat(this.previousValue);
    const curr = parseFloat(this.currentValue);
    if (isNaN(prev) || isNaN(curr)) return;

    switch (this.operation) {
      case "+": result = prev + curr; break;
      case "-": result = prev - curr; break;
      case "*": result = prev * curr; break;
      case "/": result = prev / curr; break;
      default: return;
    }

    this.currentValue = result.toString();
    this.operation = null;
    this.previousValue = "";
  }

  update() {
    this.curr.innerText = this.currentValue || "0";
    this.prev.innerText = this.operation
      ? `${this.previousValue} ${this.operation}`
      : "";
  }
}

const calc = new Calculator(
  document.getElementById("previous"),
  document.getElementById("current")
);

document.querySelectorAll("[data-number]").forEach(btn =>
  btn.onclick = () => {
    playClick();
    calc.append(btn.innerText);
    calc.update();
  }
);

document.querySelectorAll("[data-operator]").forEach(btn =>
  btn.onclick = () => {
    playClick();
    calc.choose(btn.innerText);
    calc.update();
  }
);

document.querySelector("[data-equals]").onclick = () => {
  playClick();
  calc.compute();
  calc.update();
};

document.querySelector("[data-clear]").onclick = () => {
  playClick();
  calc.clear();
  calc.update();
};

document.querySelector("[data-delete]").onclick = () => {
  playClick();
  calc.delete();
  calc.update();
};
