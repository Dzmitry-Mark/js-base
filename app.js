'use strict';

function submitForm() {
    const inputText = document.querySelector('.input').value;
    if (!inputText) {
        return;
    }
    document.querySelector('.panel').innerText = inputText;
    document.querySelector('.input').value = '';
    // document.querySelector('.notification').style.display = 'block';
    // document.querySelector('.notification').classList.add('notification_active');
    document.querySelector('.notification').classList.remove('notification_hidden');
}

function inputChange(e) {
    if (e.code === 'Enter') {
        submitForm();
    }
}
