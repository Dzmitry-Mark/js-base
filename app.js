const secretNumber = '7';

if (secretNumber === 7) { // '7' === 7 -> false, 7 === 7 -> true
    console.log(':)');
}

if (secretNumber == 7) { // '7' == 7 -> true, 7 == 7 -> true
    console.log('%-%');
}

if (Number(secretNumber) === 7) {
    console.log('Correct number');
}

const number = Number(prompt('Enter a number'));
if (number === 5) {
    console.log('Number: 5');
}