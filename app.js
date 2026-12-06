function crypto(password) {
    const data = password.split('');
    const firstPasswordPart = data.splice(0, data.length / 2).reverse();
    const temp = data[0];
    data[0] = data[data.length - 1];
    data[data.length - 1] = temp;

    return firstPasswordPart.concat(data).join('');
}

function check(encryptedPassword, password) {
    const data = encryptedPassword.split('');
    const firstPasswordPart = data.splice(0, data.length / 2).reverse();
    const temp = data[0];
    data[0] = data[data.length - 1];
    data[data.length - 1] = temp;

    if (firstPasswordPart.concat(data).join('') === password) {
        return true;
    }

    return false;
}

console.log(crypto('password'));
console.log(check(crypto('password'), 'password'));