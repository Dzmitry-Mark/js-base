function logName(name, surname) {
    console.log(`Name: ${name}, surname: ${surname}`);
}

logName('Anton', 'Kolo');

const functionReturnType = logName('Anton', 'Kolo');
console.log(typeof functionReturnType); // undefined


function calculateDepositSum(depositInUsd, rate, months) {
    return depositInUsd * (1 + rate / 12) ** months;
}

console.log(calculateDepositSum(200, 0.07, 12));