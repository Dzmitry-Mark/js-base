const age = 18;
console.log(age + 5); // '18' + 5 => '185'
console.log(Number(age) + 5);
console.log(age * 3); // 18 * 3

const userName = "John";
console.log(Number(userName) + 5); // Number(userName) => NaN
console.log(typeof NaN);
console.log(String(4) + 7); // '4' + 7 => '47'
console.log(Boolean('') + 10); // Boolean('') => false => 0 + 10 => 10
console.log(true + 2); // true => 1 + 2 => 3

const a = 2 + '10'; // '2' + '10' => '210'
console.log(a - 10); // '210' => 210 - 10 => 200