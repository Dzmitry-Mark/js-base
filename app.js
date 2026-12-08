const arr = [2, 4, 4, 10, 20];

function some(arr, number) {
    return arr.findIndex(element => element === number) !== -1;
}

console.log(some(arr, 2));
console.log(some(arr, 4));
console.log(some(arr, 11));

console.log('------------------------');

console.log(arr.some(el => el === 4));