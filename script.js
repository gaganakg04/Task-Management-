// Task management system
let tasks = [];
let taskIdCounter = 1;
let currentFilter = 'all';

// DOM elements
const taskInput = document.getElementById('taskInput');
const prioritySelect = document.getElementById('prioritySelect');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');
const totalTasksEl = document.getElementById('totalTasks');
const completedTasksEl = document.getElementById('completedTasks');
const pendingTasksEl = document.getElementById('pendingTasks');
const filterBtns = document.querySelectorAll('.filter-btn');
const clearAllBtn = document.getElementById('clearAllBtn');

// Task class
class Task {
    constructor(text, priority = 'medium') {
        this.id = taskIdCounter++;
        this.text = text;
        this.priority = priority;
        this.completed = false;
        this.createdAt = new Date();
    }
}

// Add task function
function addTask() {
    const taskText = taskInput.value.trim();
    const priority = prioritySelect.value;

    if (taskText === '') {
        alert('Please enter a task!');
        return;
    }

    const newTask = new Task(taskText, priority);
    tasks.push(newTask);

    // Clear input fields
    taskInput.value = '';
    prioritySelect.value = 'medium';

    // Update UI
    renderTasks();
    updateStats();
}

// Toggle task completion
function toggleTask(id) {
    const task = tasks.find(t => t.id === id);
    if (task) {
        task.completed = !task.completed;
        renderTasks();
        updateStats();
    }
}

// Delete task
function deleteTask(id) {
    tasks = tasks.filter(t => t.id !== id);
    renderTasks();
    updateStats();
}

// Filter tasks based on current filter
function filterTasks() {
    switch (currentFilter) {
        case 'completed':
            return tasks.filter(t => t.completed);
        case 'pending':
            return tasks.filter(t => !t.completed);
        case 'high':
            return tasks.filter(t => t.priority === 'high');
        default:
            return tasks;
    }
}

// Render tasks to the DOM
function renderTasks() {
    const filteredTasks = filterTasks();
    taskList.innerHTML = '';

    if (filteredTasks.length === 0) {
        taskList.innerHTML = '<li class="empty-state">No tasks to display</li>';
        return;
    }

    filteredTasks.forEach(task => {
        const li = document.createElement('li');
        li.className = `task-item ${task.completed ? 'completed' : ''}`;

        li.innerHTML = `
            <input type="checkbox" class="task-checkbox" ${task.completed ? 'checked' : ''} 
                   onchange="toggleTask(${task.id})">
            <span class="task-text">${escapeHtml(task.text)}</span>
            <span class="task-priority priority-${task.priority}">${task.priority}</span>
            <button class="delete-btn" onclick="deleteTask(${task.id})">Delete</button>
        `;

        taskList.appendChild(li);
    });
}

// Update statistics display
function updateStats() {
    const total = tasks.length;
    const completed = tasks.filter(t => t.completed).length;
    const pending = total - completed;

    totalTasksEl.textContent = total;
    completedTasksEl.textContent = completed;
    pendingTasksEl.textContent = pending;

    // Show/hide clear all button
    clearAllBtn.style.display = completed > 0 ? 'block' : 'none';
}

// Clear all completed tasks
function clearAllCompleted() {
    const completedCount = tasks.filter(t => t.completed).length;

    if (completedCount === 0) {
        return;
    }

    if (confirm(`Are you sure you want to delete ${completedCount} completed task(s)?`)) {
        tasks = tasks.filter(t => !t.completed);
        renderTasks();
        updateStats();
    }
}

// Escape HTML to prevent XSS attacks
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Set active filter
function setFilter(filterType) {
    currentFilter = filterType;

    // Update active button
    filterBtns.forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.filter === filterType) {
            btn.classList.add('active');
        }
    });

    renderTasks();
}

// Initialize the application
function init() {
    // Event listeners
    addBtn.addEventListener('click', addTask);

    taskInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            addTask();
        }
    });

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            setFilter(btn.dataset.filter);
        });
    });

    clearAllBtn.addEventListener('click', clearAllCompleted);

    // Initial render
    renderTasks();
    updateStats();

    // Add some sample tasks for demonstration
    setTimeout(() => {
        tasks.push(new Task('Learn JavaScript fundamentals', 'high'));
        tasks.push(new Task('Build a web project', 'medium'));
        tasks.push(new Task('Practice CSS styling', 'low'));
        tasks.push(new Task('Read web development articles', 'low'));

        // Mark one task as completed for demo
        tasks[2].completed = true;

        renderTasks();
        updateStats();
    }, 1000);
}

// Start the application when DOM is loaded
document.addEventListener('DOMContentLoaded', init);