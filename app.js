const input = prompt('What is 7 + or - 15?')

switch (true) {
    case Number(input) === 22:
    case Number(input) === -8:
    case input === 'I am not a robot':
        console.log('Success');
        break;
    default:
        console.log('You are a robot!');
}