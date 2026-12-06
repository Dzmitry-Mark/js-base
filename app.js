const role1 = 'admin';
const role2 = 'user';
const role3 = 'superuser';

const roles = ['admin', 'user', 'superuser'];
const userInfo = ['Ann', 25];

console.log(roles);
console.log(roles[0]);
console.log(roles.length);
console.log(roles[roles.length - 1]);

console.log(roles.at(0));
console.log(roles.at(-1));

const usersAge = [2040 - 2010, 10 > 0 ? 5 : 0];
console.log(usersAge);

const userNames = new Array('Pet', 'Ann', 'Kol');
console.log(userNames);

function square(el) {
    return el * el;
}

console.log(square([2, 3, 4]));