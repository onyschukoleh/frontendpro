class Calculator {
  add(a, b) {
    return a + b;
  }

  subtract(a, b) {
    return a - b;
  }

  multiply(a, b) {
    return a * b;
  }

  divide(a, b) {
    if (b === 0) {
      return "Помилка: ділення на нуль";
    }

    return a / b;
  }
}

const calc = new Calculator();

console.log("5 + 3 =", calc.add(5, 3));

console.log("10 - 4 =", calc.subtract(10, 4));

console.log("3 * 6 =", calc.multiply(3, 6));

console.log("8 / 2 =", calc.divide(8, 2));

console.log("8 / 0 =", calc.divide(8, 0));
