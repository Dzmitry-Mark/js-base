'use strict';

function submitForm() {
    const inputText = document.querySelector('.input').value;
    if (!inputText) {
        return;
    }
    document.querySelector('.panel').innerText = inputText;
    document.querySelector('.input').value = '';
    document.querySelector('.notification').classList.remove('notification-hidden');

    const textString = JSON.stringify({
        text: inputText,
    });
    localStorage.setItem('text', textString);
}

function inputChange(e) {
    if (e.code === 'Enter') {
        submitForm();
    }
}
