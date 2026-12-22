'use strict';

const successMessage = 'Success';
const user = {
    name: 'Vasya',
    roles: [],
};

function addRole(user, role) {
    if (role === 'admin') {
        console.log('Error');
        // console.log(a); Error
        return user;
    }

    user.roles.push(role);
    let successMessage = 'Ura';
    console.log(successMessage);

    function logRoles() {
        // const a = 3;
        console.log(user.roles);
    }
    logRoles();
    return user;
}
console.log(addRole(user, 'dev'));
console.log(successMessage);
