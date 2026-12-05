const userLanguage = prompt('Enter your language(en, de, ru):');

let welcomeMessage = '';

switch (userLanguage) {
    case 'en':
        welcomeMessage = 'Hello!';
        break;
    case 'de':
        welcomeMessage = 'Gutten tag!';
        break;
    case 'ru':
        welcomeMessage = 'Привет!';
        break;
    default:
        welcomeMessage = 'Not supported language!';
}

console.log(welcomeMessage);