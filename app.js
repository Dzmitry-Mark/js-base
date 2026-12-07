const power = pow => num => num ** pow;

const powOfTwo = power(2);
console.log(powOfTwo(5));

const powOfThree = power(3);
console.log(powOfThree(5));

console.log(power(4)(5));