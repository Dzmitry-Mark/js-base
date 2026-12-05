console.log('BMW' || 'Ford');
console.log(false || 'Ford');
console.log('BMW' || false);
console.log(false || false);

console.log('BMW' && 'Ford');
console.log(false && 'Ford');
console.log('BMW' && false);
console.log(false && false);

let a;
const username = a || 'Car';
console.log(username);

const isAdmin = true;
const filename = isAdmin && 'car.txt';
console.log(filename);