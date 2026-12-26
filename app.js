'use strict';

function submitForm() {
    const inputText = document.querySelector('.input').value;
    if (!inputText) {
        return;
    }
    document.querySelector('.panel').innerText = inputText;
    document.querySelector('.input').value = '';
    document.querySelector('.notification').classList.remove('notification-hidden');
}

function inputChange(e) {
    if (e.code === 'Enter') {
        submitForm();
    }
}

const obj = JSON.parse('{ "number": 32, "isAdmin": false }');
console.log(obj);
const str = JSON.stringify(obj);
console.log(str);
