const balance = 1400;
const bonusBalance = 120;
const isBanned = false;
const isExist = false;
const isSelling = true;

const canBuy = (balance >= 1000 || bonusBalance >= 100) && !isBanned && !isExist && isSelling;
console.log(`Can buy: ${canBuy ? 'Yes' : 'No'}`);