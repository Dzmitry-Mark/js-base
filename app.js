const tasks = ['Task 1'];

function Add(task) {
    tasks.push(task);
}

function Remove(task) {
    const index = tasks.indexOf(task);
    if (index === -1) {
        return;
    }

    return tasks.splice(index, 1);
}

function Prioritize(task) {
    const result = Remove(task);
    if (result) {
        tasks.unshift(result[0]);
    }
}

Add('Task 2');
Add('Task 3');
console.log(tasks);
Prioritize('Task 3');
console.log(tasks);