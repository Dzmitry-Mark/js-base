const wallet = {
    balance: 0,
    operations: [],
    increaseBalance: function (amount, operationTitle) {
        if (amount < 0) {
            return false;
        }

        this.balance += amount;
        this.operations.push({
            reason: operationTitle,
            sum: amount,
        });

        return true;
    },
    decreaseBalance: function (amount, operationTitle) {
        if (amount < 0 || amount > this.balance) {
            return false;
        }

        this.balance -= amount;
        this.operations.push({
            reason: operationTitle,
            sum: -amount,
        });

        return true;
    },
    operationsCount: function () {
        return this.operations.length;
    },
};

console.log(wallet);

wallet.increaseBalance(500, 'Зарплата');
wallet.decreaseBalance(200, 'Оплата налогов');

console.log(wallet);
console.log(wallet.operationsCount());
