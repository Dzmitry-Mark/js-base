const operationsInUsd = [100, -20, 7, -20, 123];

// const positiveOperationsInUsd = [];
// for (const operation of operationsInUsd) {
//     if (operation > 0) {
//         positiveOperationsInUsd.push(operation);
//     }
// }
//
// console.log(positiveOperationsInUsd);

const positiveOperationsInUsd = operationsInUsd.filter(operation => operation > 0);
console.log(positiveOperationsInUsd);

const positiveOperationsInRub = operationsInUsd.filter(operation => operation > 0).map(operation => operation * 60);
console.log(positiveOperationsInRub);