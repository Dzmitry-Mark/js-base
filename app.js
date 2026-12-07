const transactionsInUsd = [10, -32, 123, -12, 213];

const transactionsInRub = [];
for (const transaction of transactionsInUsd) {
    transactionsInRub.push(transaction * 60);
}

console.log(transactionsInUsd);
console.log(transactionsInRub);

console.log('---------------------');

const transactionsInRub2 = transactionsInUsd.map(transaction => transaction * 60);

console.log(transactionsInUsd);
console.log(transactionsInRub2);