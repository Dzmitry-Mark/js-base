const arr = [1, 40, -5, 10, 0];

function sortArray(arr, order = 'asc') {
    for (let i = 0; i < arr.length; i++) {
        for (let j = i + 1; j < arr.length; j++) {
            switch (order) {
                case 'desc':
                    if (arr[j] > arr[i]) {
                        const temp = arr[i];
                        arr[i] = arr[j];
                        arr[j] = temp;
                    }
                    break;
                default:
                case 'asc':
                    if (arr[i] > arr[j]) {
                        const temp = arr[i];
                        arr[i] = arr[j];
                        arr[j] = temp;
                    }
            }
        }
    }
}

console.log(arr);
sortArray(arr, 'desc');
console.log(arr);