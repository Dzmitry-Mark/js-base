'use strict';

const audi = {
    make: 'Audi',
    model: 'A3',
    year: 2005,
    damages: [],
    addDamage(part, rate) {
        console.log(`Car(${this.make} ${this.model}) added damage: ${part} ${rate}`);
        this.damages.push({
            part,
            rate,
        });
    },
};

const bmw = {
    make: 'BMW',
    model: 'X5',
    year: 2022,
    damages: [],
};

bmw.addDamage = audi.addDamage;
// bmw.addDamage('Bumper', 2);

const addDamageFunc = audi.addDamage;
// addDamageFunc('Bumper', 2);

addDamageFunc.call(audi, 'Bumper', 2);
addDamageFunc.call(bmw, ...['Bumper', 2]);

addDamageFunc.apply(audi, ['Bumper', 2]);
addDamageFunc.apply(bmw, ['Bumper', 2]);
