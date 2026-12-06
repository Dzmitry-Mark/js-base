const users = ['Ann', 'Mike', 'Kate'];
console.log(users);

users[1] = 'Peter';
console.log(users);

const newUsersArrLength = users.push('Mike');
console.log(users);
console.log(newUsersArrLength);

const newUsersArrLength2 = users.unshift('Alex');
console.log(users);
console.log(newUsersArrLength2);

const el = users.pop();
console.log(users);
console.log(el);

const el2 = users.shift();
console.log(users);
console.log(el2);