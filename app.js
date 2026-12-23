'use strict';

function sumNum(num1, num2) {
    console.log(this);
    console.log(arguments);
    console.log(arguments[0]);
    return num1 + num2;
}

const sumNumArr = (num1, num2) => {
    console.log(this);
    // console.log(arguments); Error
    return num1 + num2;
};

console.log(sumNum(1, 2));
console.log(sumNumArr(1, 2));
