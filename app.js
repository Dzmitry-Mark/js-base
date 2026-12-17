const userName = 'Вася AKA Терминатор Пупкин';

const firstIndex = userName.indexOf(' ');
const lastIndex = userName.lastIndexOf(' ') + 1;
const fullName = userName.slice(0, firstIndex) + ' ' + userName.slice(lastIndex);

console.log(`Full name: ${fullName}`);