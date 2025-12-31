import { checkIsLate } from "./dateTime.js";

// List Rendering Function
export function renderTasks(tasks) {
  $("#todo-list").empty();
  $("#done-list").empty();

  let todoCounter = 0;
  let doneCounter = 0;

  if (tasks.length === 0) {
    $("#todo-list").html(`
                <div class="text-center py-12 text-slate-400 empty-state">
                    <div class="text-4xl mb-2">📝</div>
                    <p>No Available Tasks</p>
                </div>
            `);
    $("#done-list").html(`
                <div class="text-center py-12 text-slate-400 empty-state">
                    <div class="text-4xl mb-2">🎉</div>
                    <p>No Submitted Tasks</p>
                </div>
            `);
  }

  tasks.forEach((task, index) => {
    const isLate = checkIsLate(task.date);
    const showLateStyle = isLate && !task.completed;
    const taskHtml = `
                <div class="task-card p-4 md:p-5 bg-white rounded-xl shadow-md border border-slate-100 flex items-start gap-3 priority-${task.priority.toLowerCase()} ${
      showLateStyle ? "is-late" : ""
    } hover:shadow-lg transition-all duration-300">
                    <input type="checkbox" ${task.completed ? "checked" : ""} 
                        class="task-checkbox mt-1.5 h-5 w-5 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500" 
                        data-index="${index}" ${ task.completed ? "disabled" : "" }>
                    
                    <div class="flex-1 min-w-0">
                        <div class="flex justify-between items-start gap-2">
                            <p class="font-medium text-slate-800 leading-relaxed ${
                              task.completed ? "task-done-text" : ""
                            } break-words">${task.text}</p>
                            <button class="delete-task text-slate-400 hover:text-red-500 transition flex-shrink-0 p-1 rounded-lg hover:bg-red-50" data-index="${index}">
                                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                    <path fill-rule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clip-rule="evenodd" />
                                </svg>
        
                                </button>
                        </div>
                        <div class="flex flex-wrap gap-2 items-center mt-3">
                            <span class="text-xs text-slate-400 font-semibold uppercase bg-slate-50 px-2 py-1 rounded">${
                              task.date
                            }</span>
                            <span class="text-xs px-3 py-1 rounded-full bg-slate-100 text-slate-600 font-medium">${
                              task.priority
                            } Priority</span>
                            ${
                              isLate
                                ? '<span class="late-tag">Overdue</span>'
                                : ""
                            }
                        </div>
                    </div>
                </div>`;

    if (task.completed) {
      if (doneCounter === 0) $("#done-list").empty();
      $("#done-list").append(taskHtml);
      doneCounter++;
    } else {
      if (todoCounter === 0) $("#todo-list").empty();
      $("#todo-list").append(taskHtml);
      todoCounter++;
    }
  });

  $("#todo-count").text(todoCounter);
  $("#done-count").text(doneCounter);

  // Save to localStorage
  localStorage.setItem("myTasks", JSON.stringify(tasks));
}
