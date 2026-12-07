const arr = [1, 4, 4, 10];

const avg = arr.reduce((acc, number, i) => {
    if (i !== arr.length - 1) {
        return acc += number;
    }

    return (acc + number) / arr.length;
});
console.log(avg);