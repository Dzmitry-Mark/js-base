const initialBalance = 100;
const operations = [1000, -700, 300, -500, 10000];

function getBalance(initialBalance, arrayOfOperations) {
    let balance = initialBalance;
    for (const operation of arrayOfOperations) {
        balance += operation;
    }

    return balance;
}

function checkOperations(initialBalance, arrayOfOperations) {
    let balance = initialBalance;
    let isOk = true;

    for (const operation of arrayOfOperations) {
        balance += operation;
        if (balance < 0) {
            isOk = false;
            break;
        }
    }

    return isOk;
}

function averageOperations(arrayOfOperations) {
    let positiveSum = 0;
    let positiveCount = 0;
    let negativeSum = 0;
    let negativeCount = 0;

    for (const operation of arrayOfOperations) {
        if (operation > 0) {
            positiveSum += operation;
            positiveCount++;
        }

        if (operation < 0) {
            negativeSum += operation;
            negativeCount++;
        }
    }

    return [positiveSum / positiveCount, negativeSum / negativeCount];
}

const balance = getBalance(initialBalance, operations);
console.log(balance);