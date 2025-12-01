// Get references to the HTML elements we need
const taskInput = document.getElementById('task-input');
const addTaskBtn = document.getElementById('add-task-btn');
const taskList = document.getElementById('task-list');

// --- EVENT LISTENERS ---

// 1. Add task when the button is clicked
addTaskBtn.addEventListener('click', addTask);

// 2. Add task when the 'Enter' key is pressed in the input field
taskInput.addEventListener('keypress', function(event) {
    // Check if the pressed key is the 'Enter' key (key code 13)
    if (event.key === 'Enter') {
        addTask();
    }
});

// 3. Handle clicks on the task list (for completing or deleting)
taskList.addEventListener('click', handleTaskActions);


// --- FUNCTIONS ---

/**
 * Creates a new task item and adds it to the list.
 */
function addTask() {
    const taskText = taskInput.value.trim();

    // Do nothing if the input is empty
    if (taskText === "") {
        alert("Please enter a homework task.");
        return;
    }

    // 1. Create the new list item (<li>)
    const listItem = document.createElement('li');
    listItem.innerHTML = `
        <span>${taskText}</span>
        <button class="delete-btn">×</button>
    `;
    
    // Add a click listener to the list item itself to toggle 'completed'
    listItem.addEventListener('click', toggleComplete);

    // 2. Add the new item to the task list (<ul>)
    taskList.appendChild(listItem);

    // 3. Clear the input field for the next task
    taskInput.value = '';
}

/**
 * Toggles the 'completed' class on a task item.
 * @param {Event} event The click event.
 */
function toggleComplete(event) {
    // Only toggle if the target is NOT the delete button
    if (!event.target.classList.contains('delete-btn')) {
        this.classList.toggle('completed');
    }
}

/**
 * Handles deleting a task item.
 * @param {Event} event The click event on the task list.
 */
function handleTaskActions(event) {
    const target = event.target;
    
    // Check if the clicked element is the delete button
    if (target.classList.contains('delete-btn')) {
        // Find the parent <li> element and remove it
        target.parentElement.remove();
    }
}