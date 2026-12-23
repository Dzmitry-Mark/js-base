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

        updatedTask.title = task.title ?? updatedTask.title;
        updatedTask.priority = task.priority ?? updatedTask.priority;
        return updatedTask;
    },
    sortByPriority: function () {
        return this.tasks.sort((a, b) => a.priority - b.priority);
    },
};

const newTask = {
    id: 1,
    title: 'New Task',
    priority: 1,
};

const newTask2 = {
    id: 2,
    title: 'New Task 2',
    priority: 2,
};

ToDoList.add(newTask);
ToDoList.add(newTask2);

console.log(
    ToDoList.update({
        id: 2,
        priority: 10,
    })
);
console.log(ToDoList.sortByPriority());
console.log(ToDoList.removeById(1));
