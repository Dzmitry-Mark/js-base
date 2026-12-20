let user = {
    name: 'Вася',
    age: 40,
    city: 'Moscow',
};

const { age, ...userWithoutAge } = user;
console.log(age);
console.log(userWithoutAge);

const additionalData = {
    skills: ['Разработка', 'Дизайн'],
    creditCard: '1234-1234-1234-1234',
};

user = {
    ...user,
    ...additionalData,
};

console.log(user);
