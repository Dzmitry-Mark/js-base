'use strict';

const user = {
    name: 'John',
    surname: 'Connor',
    age: 20,
    getFullName: function () {
        console.log(this);
        console.log(`${this.name} ${this.surname}`);

        //function canDrink() {
        const canDrink = () => {
            console.log(this);
            const message = this.age >= 18 ? 'Can drink' : 'Can not drink';
            console.log(message);
        };

        canDrink();
    },
    getFullNameArrow: () => {
        console.log(`${this.name} ${this.surname}`);
    },
};

user.getFullName();
user.getFullNameArrow();
