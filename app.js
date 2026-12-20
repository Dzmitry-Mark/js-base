const card = '2342-8345-0345-8353';

function calculateLuhn(card) {
    const cardNumbers = card.replaceAll('-', '').split('');

    const result = cardNumbers.reduce((acc, number, index) => {
        if ((index + 1) % 2 === 0) {
            acc += Number(number);
            return acc;
        }

        acc += Number(number) * 2 > 9 ? Number(number) * 2 - 9 : Number(number) * 2;
        return acc;
    }, 0);

    return result % 10 === 0;
}

console.log(calculateLuhn('4561-2612-1234-5467'));
console.log(calculateLuhn(card));