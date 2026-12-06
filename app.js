const arr = [1, 3, 4, 5, 6, 8];

for (let i = 0; i < arr.length; i++) {
    console.log(arr[i]);
}

console.log('------------------');

for (const element of arr) {
    console.log(element);
}

console.log('-------------------');

for (const index in arr) {
    console.log(index);
}