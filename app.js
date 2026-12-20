const user = {
    name: 'Вася',
    surname: 'Пупкин',
    age: 24,
    skills: ['Программирование', 'Готовка'],
    eduBasic: 'School 10',
    eduPro: 'MFTI',
};

console.log(user);
console.log(user.skills);
console.log(user['skills']);

const level = 'Pro';
console.log(user['edu' + level]);

console.log(user.city);
user['city'] = 'Moscow';
console.log(user.city);

user.age = 30;
console.log(user);
