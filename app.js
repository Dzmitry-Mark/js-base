function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

function power(a, b) {
    return a ** b;
}

function calculate(a, b, fn) {
    console.log(fn.name);
    return fn(a, b);
}

console.log(calculate(10, 8, add));
console.log(calculate(4, 8, subtract));
console.log(calculate(5, 2, power));