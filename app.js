'use strict';

// document.querySelector('.button').addEventListener('click', () => {
//     const inputText = document.querySelector('.input').value;
//     if (!inputText) {
//         return;
//     }
//     document.querySelector('.panel').innerText = inputText;
//     document.querySelector('.input').value = '';
// });

function changeClick() {
    const inputText = document.querySelector('.input').value;
    if (!inputText) {
        return;
    }
    document.querySelector('.panel').innerText = inputText;
    document.querySelector('.input').value = '';
}
