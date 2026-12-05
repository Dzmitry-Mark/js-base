const balanceUSD = 23000;
const bmwPriceUSD = 50000;
const fordPriceUSD = 20000;

const message = balanceUSD >= bmwPriceUSD ? 'BMW' : balanceUSD >= fordPriceUSD ? 'Ford' : 'Bicycle';

console.log(`Can buy: ${message}`);