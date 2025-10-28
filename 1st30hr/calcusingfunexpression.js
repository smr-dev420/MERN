function calc(a, b, operator) {
  if (operator === "+") {
    console.log(a + b);
  }
  if (operator === "-") {
    console.log(a - b);
  }
  if (operator === "*") {
    console.log(a * b);
  }
  if (operator === "/") {
    console.log(a / b);
  }
}
calc(2, 8, "+");
calc(2, 8, "-");
calc(2, 8, "*");
calc(2, 8, "/");
