function ToDoList() {
    let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

    const Input = document.getElementById('taskInput');
    const Button = document.getElementById('addTaskButton');
    const List = document.getElementById('taskList');

    function createTaskUi(task, index) {
        const listItem = document.createElement('li');

        const taskText = document.createElement('span');
        taskText.textContent = task.text;
        taskText.className = 'task-text';

        if (task.completed) {
            taskText.classList.add('completed');
        }

        const deleteButton = document.createElement('button');
        deleteButton.textContent = 'Delete';
        deleteButton.className = 'delete-button';

        listItem.append(taskText, deleteButton);
        List.appendChild(listItem);

        deleteButton.addEventListener('click', function () {
            tasks.splice(index, 1);
            localStorage.setItem('tasks', JSON.stringify(tasks));
            renderTasks();
        });

        taskText.addEventListener('click', function () {
            task.completed = !task.completed;
            localStorage.setItem('tasks', JSON.stringify(tasks));
            renderTasks();
        });

        Input.value = '';

        return listItem;
    }

    function renderTasks() {
        List.innerHTML = '';

        tasks.forEach((task, index) => {
            createTaskUi(task, index);
        });
    }

    Button.addEventListener('click', function () {
        const task = Input.value;

        if (task.trim() === '') {
            alert('Please enter a task!');
            return;
        }

        tasks.push({
            text: task,
            completed: false
        });
        localStorage.setItem('tasks', JSON.stringify(tasks));

        renderTasks();
        Input.value = '';
    });

    Input.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') {
            Button.click();
        }
    });

    renderTasks();
}
ToDoList();