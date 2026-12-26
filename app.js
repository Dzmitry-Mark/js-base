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
    // document.querySelector('.notification').classList.remove('notification_hidden');
    console.log(document.querySelector('.notification').getAttribute('class'));
    document.querySelector('.notification').setAttribute('class', 'notification');

    document.querySelector('.notification').setAttribute('key', '1');
    document.querySelector('.notification').setAttribute('user-id', '1');
    console.log(Number(document.querySelector('.notification').getAttribute('user-id')));
}

function inputChange(e) {
    if (e.code === 'Enter') {
        submitForm();
    }
}

const panelText = 'Панель';
const panelClass = 'button';
const newElement = document.createElement('div');
newElement.setAttribute('user-id', '1');
newElement.classList.add('panel');
newElement.innerHTML = `<button class="${panelClass}">${panelText}</button>`;
document.querySelector('.test').appendChild(newElement);
