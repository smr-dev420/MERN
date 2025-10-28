const calc = function (a, b, operator) {
  switch (operator) {
    case "+":
      return a + b;
    case "-":
      return a - b;
    case "*":
      return a * b;
    case "/":
      return b !== 0 ? a / b : "Cannot divide by zero";
    default:
      return "Invalid operator";
  }
};

console.log(calc(10, 5, "+")); 
console.log(calc(10, 5, "-")); 
console.log(calc(10, 5, "*")); 
console.log(calc(10, 5, "/")); 
