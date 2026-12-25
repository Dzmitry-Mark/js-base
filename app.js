'use strict';

const userInfo = {
    balance: 0,
    operations: 0,
    increase(sum) {
        this.balance += sum;
        this.operations++;
    },
};

function createUser() {
    const newUser = { ...userInfo };
    return function () {
        return newUser;
    };
}

const user1 = createUser();
const user2 = createUser();

user1().increase(100);
user2().increase(200);

console.log(user1());
console.log(user2());
