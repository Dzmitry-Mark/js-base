const user = {
    name: 'Вася',
    surname: 'Пупкин',
    age: 30,
    skills: ['Разработка', 'DevOps'],
    getFullName: function () {
        return `${this.name} ${this.surname}`;
    },
};

console.log(user.getFullName());
