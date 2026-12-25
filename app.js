'use strict';

const user = {
    login: 'John',
    role: 'admin',
    password: '123456',
};

function removePassword(reset) {
    this.password = reset ? undefined : '1';
}

const userRemovePassword = removePassword.bind(user, true);
userRemovePassword();
console.log(user);
