// Todo list data
let todos = [
    { id: 1, title: 'todo 1', description: '', expanded: false },
    { id: 2, title: 'todo 2', description: '', expanded: false }
];

let nextId = 3;

// DOM elements
const todoInput = document.getElementById('todoInput');
const descriptionInput = document.getElementById('descriptionInput');
const addButton = document.getElementById('addButton');
const todoList = document.getElementById('todoList');

// Initialize the app
function init() {
    renderTodos();
    
    // Add event listeners
    addButton.addEventListener('click', addTodo);
    todoInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            addTodo();
        }
    });
}

// Render all todos
function renderTodos() {
    todoList.innerHTML = '';
    
    todos.forEach(todo => {
        const todoItem = createTodoItem(todo);
        todoList.appendChild(todoItem);
    });
}

// Create a todo item element
function createTodoItem(todo) {
    const todoItem = document.createElement('div');
    todoItem.className = 'todo-item';
    
    // Checkbox
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.className = 'todo-checkbox';
    checkbox.checked = todo.checked || false;
    checkbox.addEventListener('change', (e) => {
        e.stopPropagation();
        todo.checked = checkbox.checked;
    });
    
    // Todo content
    const todoContent = document.createElement('div');
    todoContent.className = 'todo-content';
    
    const todoTitle = document.createElement('div');
    todoTitle.className = 'todo-title';
    todoTitle.textContent = todo.title;
    
    const descriptionContainer = document.createElement('div');
    descriptionContainer.className = 'todo-description-container';
    
    const todoDescription = document.createElement('div');
    todoDescription.className = 'todo-description';
    todoDescription.textContent = todo.description || '';
    
    descriptionContainer.appendChild(todoDescription);
    todoContent.appendChild(todoTitle);
    todoContent.appendChild(descriptionContainer);
    
    // Delete button
    const deleteButton = document.createElement('button');
    deleteButton.className = 'delete-button';
    deleteButton.textContent = 'delete';
    deleteButton.addEventListener('click', (e) => {
        e.stopPropagation();
        deleteTodo(todo.id);
    });
    
    // Click on todo item to toggle description
    todoItem.addEventListener('click', (e) => {
        // Don't toggle if clicking on checkbox or delete button
        if (e.target === checkbox || e.target === deleteButton || e.target.closest('.delete-button')) {
            return;
        }
        
        todo.expanded = !todo.expanded;
        if (todo.expanded) {
            // Set max-height to actual scrollHeight for smooth animation
            descriptionContainer.style.maxHeight = descriptionContainer.scrollHeight + 'px';
            descriptionContainer.classList.add('expanded');
        } else {
            descriptionContainer.style.maxHeight = '0px';
            descriptionContainer.classList.remove('expanded');
        }
    });
    
    // Set initial expanded state
    if (todo.expanded) {
        descriptionContainer.classList.add('expanded');
        setTimeout(() => {
            descriptionContainer.style.maxHeight = descriptionContainer.scrollHeight + 'px';
        }, 0);
    }
    
    todoItem.appendChild(checkbox);
    todoItem.appendChild(todoContent);
    todoItem.appendChild(deleteButton);
    
    return todoItem;
}

// Add a new todo
function addTodo() {
    const title = todoInput.value.trim();
    const description = descriptionInput.value.trim();
    
    if (title === '') {
        return;
    }
    
    const newTodo = {
        id: nextId++,
        title: title,
        description: description,
        expanded: false
    };
    
    todos.push(newTodo);
    
    // Clear inputs
    todoInput.value = '';
    descriptionInput.value = '';
    
    // Re-render
    renderTodos();
}

// Delete a todo
function deleteTodo(id) {
    todos = todos.filter(todo => todo.id !== id);
    renderTodos();
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', init);

