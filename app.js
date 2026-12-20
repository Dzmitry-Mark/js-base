const warehouse = {
    goods: [],
    findGoodById: function (id) {
        return this.goods.find((good) => good.id === id);
    },
    addGood: function (good) {
        if (this.findGoodById(good.id)) {
            return;
        }

        this.goods.push(good);
    },
    getWeightKg: function () {
        return this.goods.reduce((acc, el) => {
            acc += el?.weight?.kg ? el.weight.kg : 0;
            return acc;
        }, 0);
    },
};

const car = {
    id: 1,
    weight: {
        kg: 1000,
    },
    brand: 'Ford',
};

const chair = {
    id: 2,
    weight: {
        kg: 2,
    },
};

const paper = {
    id: 3,
    color: 'red',
};

warehouse.addGood(car);
warehouse.addGood(chair);
warehouse.addGood(paper);

console.log(warehouse);
console.log(warehouse.findGoodById(1));
console.log(warehouse.getWeightKg());
