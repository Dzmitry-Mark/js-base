const depositUSD = 12000;
const rate = 0.07;
const durationInMonths = 24;
const houseCostUSD = 13500;

const balanceUSD = depositUSD * (1 + rate / 12) ** durationInMonths;

if (balanceUSD >= houseCostUSD) {
    console.log(`Can buy, remainder: ${(balanceUSD - houseCostUSD).toFixed(2)}$`);
} else {
    console.log(`Can't buy :(`);
}
