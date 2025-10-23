// Select elements
const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const deleteAllBtn = document.getElementById('deleteAllBtn');
const taskList = document.getElementById('taskList');

// Event listeners
addTaskBtn.addEventListener('click', addTask);
deleteAllBtn.addEventListener('click', deleteAllTasks);

// Function to add task
function addTask() {
  const taskText = taskInput.value.trim();
  if (taskText === '') {
    alert('Please enter a task!');
    return;
  }

  // Create list item
  const li = document.createElement('li');
  li.className = 'list-group-item';

  // Create text node
  const span = document.createElement('span');
  span.textContent = taskText;
  span.classList.add('task-text');

  // Create action buttons
  const btnGroup = document.createElement('div');

  const editBtn = document.createElement('button');
  editBtn.textContent = 'Edit';
  editBtn.className = 'btn btn-sm btn-warning me-2';
  editBtn.addEventListener('click', () => editTask(span));

  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = 'Delete';
  deleteBtn.className = 'btn btn-sm btn-danger';
  deleteBtn.addEventListener('click', () => li.remove());

  // Toggle task completion
  span.addEventListener('click', () => {
    span.classList.toggle('completed');
  });

  // Append everything
  btnGroup.appendChild(editBtn);
  btnGroup.appendChild(deleteBtn);
  li.appendChild(span);
  li.appendChild(btnGroup);
  taskList.appendChild(li);

  // Clear input
  taskInput.value = '';
}

// Function to edit task
function editTask(span) {
  const newTask = prompt('Edit your task:', span.textContent);
  if (newTask !== null && newTask.trim() !== '') {
    span.textContent = newTask.trim();
  }
}

// Function to delete all tasks
function deleteAllTasks() {
  taskList.innerHTML = '';
}
