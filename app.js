function getExchangeRate(fromCurrency = 'usd', toCurrency = 'eur') {
    if (fromCurrency === toCurrency) {
        return 1;
    }

    if (fromCurrency === 'usd') {
        switch (toCurrency) {
            case 'eur':
                return 0.92;
            case 'rub':
                return 82.92;
            default:
                return null;
        }
    }

    if (fromCurrency === 'eur' && toCurrency === 'rub') {
        return 89.84;
    }

    return null;
}

function convertCurrency(amount, fromCurrency = 'usd', toCurrency = 'eur') {
    let rate = getExchangeRate(fromCurrency, toCurrency);
    if (rate === null) {
        rate = getExchangeRate(toCurrency, fromCurrency);
        return rate === null ? null : amount * (1 / rate);
    }

    return amount * rate;
}

console.log(convertCurrency(1));