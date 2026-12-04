const payRateUSD = 80;
const projectHours = 40;
const availableHours = (11 - 2) * 5;

console.log('Will I be able to work? ' + (availableHours > projectHours));
console.log('Cost of work: ' + projectHours * payRateUSD + '$');
