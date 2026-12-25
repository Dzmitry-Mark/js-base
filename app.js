'use strict';

function changeBalance() {
    let balance = 0;
    // let key = 'adsaad';
    return function (sum) {
        balance += sum;
        console.log(`Balance: ${balance}`);
    };
}

const change = changeBalance();
change(100);
change(-50);
change(200);
console.log(change.dir);

const change2 = changeBalance();
change2(100);
console.log(change2.dir);
