import { updateDateTime, checkIsLate } from './utils/dateTime.js';
import { renderTasks } from './utils/tasks.js';

$(document).ready(function() {
    let tasks = JSON.parse(localStorage.getItem('myTasks')) || [];

    // Event Handler: Add Task
    $('#add-task').on('click', function() {
        const text = $('#task-input').val().trim();
        const priority = $('#task-priority').val();
        const customDate = $('#task-date').val(); 
        const date = customDate || new Date().toLocaleDateString('en-CA'); 

        if (text) {
            tasks.push({ text, priority, date, completed: false });
            $('#task-input').val('');
            $('#task-date').val(''); 
            renderTasks(tasks);
        } else {
            alert("Write the task first!");
        }
    });

    // Event Handler: Checkbox (Toggle Done)
    $(document).on('change', '.task-checkbox', function() {
        const index = $(this).data('index');
        tasks[index].completed = $(this).is(':checked');
        renderTasks(tasks);
    });

    // Event Handler: Delete 1 Task
    $(document).on('click', '.delete-task', function() {
        const index = $(this).data('index');
        tasks.splice(index, 1);
        renderTasks(tasks);
    });

    // Event Handler: Delete All (hanya To Do)
    $('#delete-all').on('click', function() {
        if (confirm("Are you sure?")) {
            tasks = tasks.filter(task => task.completed === true);
            renderTasks(tasks);
        }
    });

    // Initialize
    updateDateTime();
    renderTasks(tasks);
});