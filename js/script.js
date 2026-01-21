// Ambil data dari LocalStorage saat halaman dibuka
let tasks = JSON.parse(localStorage.getItem('myTasks')) || [];

const todoInput = document.getElementById('todo-input');
const dateInput = document.getElementById('date-input');
const addBtn = document.getElementById('add-btn');
const todoList = document.getElementById('todo-list');

function renderTasks() {
    todoList.innerHTML = '';
    tasks.forEach((task, index) => {
        const li = document.createElement('li');
        if (task.completed) li.classList.add('completed');
        
        li.innerHTML = `
            <span>${task.text} - <small>${task.date}</small></span>
            <div>
                <button onclick="toggleTask(${index})">✔</button>
                <button onclick="deleteTask(${index})">🗑</button>
            </div>
        `;
        todoList.appendChild(li);
    });
    localStorage.setItem('myTasks', JSON.stringify(tasks));
}

addBtn.addEventListener('click', () => {
    if (todoInput.value === '' || dateInput.value === '') {
        alert("Isi dulu ya!");
        return;
    }
    tasks.push({ text: todoInput.value, date: dateInput.value, completed: false });
    todoInput.value = '';
    dateInput.value = '';
    renderTasks();
});

function deleteTask(index) {
    tasks.splice(index, 1);
    renderTasks();
}

function toggleTask(index) {
    tasks[index].completed = !tasks[index].completed;
    renderTasks();
}

renderTasks();