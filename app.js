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

localStorage.setItem('token', 'hsefishfi');
localStorage.setItem('token1', 'true');

console.log(localStorage.getItem('token'));
console.log(localStorage.getItem('token1'));

localStorage.removeItem('token1');
localStorage.clear();
