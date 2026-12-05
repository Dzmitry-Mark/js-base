const role = 'admin';

if (role === 'admin') {
    console.log('admin role');
} else if (role === 'manager') {
    console.log('manager role');
} else if (role === 'ceo') {
    console.log('ceo role');
}

switch (role) {
    case 'admin':
        console.log('admin role');
        break;
    case 'manager':
        console.log('manager role');
        break;
    case 'ceo':
        console.log('ceo role');
        break;
    default:
        console.log('Unknown role');
}

const number = 5;
switch (number) {
    case 1:
    case 2:
    case 3:
        console.log(':)');
        break;
    case 4:
        console.log(':|');
        break;
    default:
        console.log('Unknown number');
}

switch (true) {
    case number > 0:
        console.log('Positive number');
        break;
    case number < 0:
        console.log('Negative number');
        break;
    default:
        console.log('0');
}