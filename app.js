const arr = [2, 4, 4, 10];

let elGreaterThan5;
for (const number of arr) {
    if (number > 5) {
        elGreaterThan5 = number;
        break;
    }
}

console.log(elGreaterThan5);

console.log('-----------------------');

elGreaterThan5 = arr.find(el => el > 5);
const elGreaterThan5Index = arr.findIndex(el => el > 5);

console.log(elGreaterThan5);
console.log(elGreaterThan5Index);