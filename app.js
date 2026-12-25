'use strict';

// document.querySelector('.button').addEventListener('click', () => {
//     const inputText = document.querySelector('.input').value;
//     if (!inputText) {
//         return;
//     }
//     document.querySelector('.panel').innerText = inputText;
//     document.querySelector('.input').value = '';
// });

function submitForm() {
    const inputText = document.querySelector('.input').value;
    if (!inputText) {
        return;
    }
    document.querySelector('.panel').innerText = inputText;
    document.querySelector('.input').value = '';
}

function inputChange(e) {
    if (e.code === 'Enter') {
        submitForm();
    }
}

// document.querySelector('.input').addEventListener('keydown', (e) => {
//     if (e.code === 'Enter') {
//         submitForm();
//     }
// });
