const cities = {
    msk: {
        lt: 200,
        temp: 25,
    },
    spb: {
        lt: 100,
        temp: 20,
    },
};

let sumTemp = 0;
let citiesCount = Object.keys(cities).length;
for (const key in cities) {
    sumTemp += cities[key].temp;
}

console.log(sumTemp / citiesCount);
