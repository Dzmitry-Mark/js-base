const str = 'Вася Пупкин';
console.log(str.includes('а'));
console.log(str.startsWith('Ва'));
console.log(str.endsWith('н'));

console.log(str.toLowerCase());
console.log(str.toUpperCase());
console.log(str.replace('В', 'Ф'));
console.log(str.replace('П', 'Д'));
console.log(str.replaceAll('а', 'и'));
console.log(str.replace(/а/g, 'и'));

const str2 = '   Вася Пупкин     \n';
console.log(str2.trim());