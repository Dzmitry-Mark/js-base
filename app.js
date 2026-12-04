const projectName = 'Alert Kart';
const price = 22233;
const author = 'Alex';

const template = 'Project name: ' + projectName + ', price: ' + price + ', author: ' + author;
console.log(template);

const template2 = `Project name: ${projectName}, price: ${price}, author: ${author}`;
console.log(template2);

const template3 = 'Project\nPrice: ' + price;
console.log(template3);

const template4 = `Project
Price: ${price}`;
console.log(template4);