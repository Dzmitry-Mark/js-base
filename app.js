const ToDoList = {
    tasks: [],
    add: function (task) {
        if (this.tasks.find((existingTask) => existingTask.id === task.id)) {
            return;
        }
        this.tasks.push({ ...task });
    },
    removeById: function (id) {
        const index = this.tasks.findIndex((task) => task.id === id);
        if (index === -1) return null;

        return this.tasks.splice(index, 1)[0];
    },
    update: function (task) {
        const updatedTask = this.tasks.find((existingTask) => existingTask.id === task.id);
        if (!updatedTask) {
            console.log(`No task with id: ${task.id} found.`);
            return;
        }

        updatedTask.name = task.name ?? updatedTask.name;
        updatedTask.description = task.description ?? updatedTask.description;
        updatedTask.order = task.order ?? updatedTask.order;
        return updatedTask;
    },
    sortByOrder: function () {
        return this.tasks.sort((a, b) => b.order - a.order);
    },
};

const newTask = {
    tasks: [
        {
            id: 1,
            name: 'Task 1',
            description: 'New task',
            order: 2,
        },
    ],
};

ToDoList.add.apply(newTask, [
    {
        id: 2,
        name: 'Task 2',
        description: 'New task',
        order: 5,
    },
]);
console.log(newTask.tasks);

ToDoList.add.call(newTask, {
    id: 3,
    name: 'Task 3',
    description: 'New task',
    order: 1,
});
console.log(newTask.tasks);

ToDoList.sortByOrder.call(newTask);
console.log(newTask.tasks);

ToDoList.removeById.call(newTask, 2);
console.log(newTask.tasks);

const updateNewTask = ToDoList.update.bind(newTask);
updateNewTask({
    id: 3,
    name: 'Task 3',
    description: 'New test task',
    order: 20,
});
console.log(newTask.tasks);
