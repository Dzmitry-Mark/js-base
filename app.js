console.log(this);

function addNumber(num1, num2) {
    console.log(this);
    return num1 + num2;
}

const addNumber2 = (num1, num2) => {
    console.log(this);
    return num1 + num2;
};

addNumber(2, 4);
addNumber2(4, 6);

const user = {
    name: 'John',
    surname: 'Connor',
    getFullName: function () {
        console.log(this);
        return `${this.name} ${this.surname}`;
    },
};

user.getFullName();

const user2 = {
    name: 'Vasya',
    surname: 'Connor',
};

user2.getFullName = user.getFullName;
user2.getFullName();

const getFullName = user2.getFullName;
getFullName();
