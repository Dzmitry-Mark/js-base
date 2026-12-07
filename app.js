function filter(array, removeItem) {
    const result = [];
    for (const item of array) {
        if (!removeItem(item)) {
            result.push(item);
        }
    }

    return result;
}

function removeItem(item) {
    return item < 5;
}

const items = [1, 23, 43, 6, 2, 3, 67, 0, 4];
console.log(filter(items, removeItem));