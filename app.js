const arr = [1, 2, 3, 4, 5];
console.log(arr);

console.log('---------------------');

console.log(new Array(5));

const arr2 = new Array(5);
console.log(arr2);
arr2.fill(1, 0, 3);
arr2.fill(2, 3, 5);
console.log(arr2);

const arr3 = Array.from({length: 5}, (curl, i) => i + 10);
console.log(arr3);