function getData() {
    return ['Anton', 18, 'Moscow'];
}

// const userName = getData()[0];
// const age = getData()[1];
// const city = getData()[2];

const [userName, _, city] = getData();
console.log(userName, city);