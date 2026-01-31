
// * Type
type Priority = "low" | "medium" | "high"

enum Status {
  todo,
  inProgress,
  completed
}

// * Interface
interface Task {
  id: number,
  name: string,
  descreption: string,
  date: string,
  priority: Priority,
  status: Status
}
 

// * Get Elements
let addTaskBtn = document.getElementById("addTaskBtn") as HTMLButtonElement
let taskTitle = document.getElementById("taskTitle") as HTMLInputElement
let taskPriority = document.getElementById("taskPriority") as HTMLSelectElement
let taskDate = document.getElementById("taskDate") as HTMLInputElement
let taskDescription = document.getElementById("taskDescription") as HTMLTextAreaElement
let submitBtn = document.getElementById("submitBtn") as HTMLButtonElement
let taskForm = document.getElementById("taskForm") as HTMLFormElement
let closeBtn = document.getElementById("close-modal-btn") as HTMLButtonElement
let cancleBtn = document.getElementById("cancel-btn") as HTMLButtonElement



let modalOverlay = document.getElementById("modalOverlay")

//col
let toDoCol = document.getElementById("tasksTodo") as HTMLElement
let inProgressCol = document.getElementById("tasks-in-progress") as HTMLElement
let completedCol = document.getElementById("tasks-completed") as HTMLElement


let allTasks: Task[] = loadData()
// function loadData() {
//   if (localStorage.getItem("Tasks")) {
//     return JSON.parse(localStorage.getItem("Tasks") || "[]")
//   }
// }
function loadData(): Task[] {
  const data = localStorage.getItem("Tasks");
  return data ? JSON.parse(data) : [];
}

addTaskBtn.addEventListener("click", function () {
  modalOverlay?.classList.remove("hidden")
})
closeBtn.onclick = cloesmodal;
cancleBtn.onclick = cloesmodal;

function cloesmodal() {
  modalOverlay?.classList.add("hidden")
}



taskForm.addEventListener('submit', (e: any) => {
  e.preventDefault();
  const date: Task = {
    name: taskTitle.value,
    descreption: taskDescription.value,
    id: Date.now(),
    priority: taskPriority.value as Priority,
    date: taskDate.value,
    status: 2
  }
  allTasks.push(date);
  console.log(allTasks);
  save()
  render()

})
taskForm.addEventListener('submit', (e) => {
    e.preventDefault();

    if (editTaskId !== null) {
        // تعديل
        const task = allTasks.find(t => t.id === editTaskId);
        if (!task) return;

        task.name = taskTitle.value;
        task.descreption = taskDescription.value;
        task.date = taskDate.value;
        task.priority = taskPriority.value as Priority;

        editTaskId = null; // رجّع للوضع الطبيعي
    } else {
        // إضافة جديدة
        const newTask: Task = {
            id: Date.now(),
            name: taskTitle.value,
            descreption: taskDescription.value,
            date: taskDate.value,
            priority: taskPriority.value as Priority,
            status: Status.todo
        };
        allTasks.push(newTask);
    }

    save();
    render();
    cloesmodal();
    taskForm.reset();
});
let editTaskId: number | null = null;
render()
// submitBtn.addEventListener("click", () =>{
//   const date: Task ={
//     name: taskTitle.value,
//     descreption: taskDescription.value,
//     id: Date.now(),
//     priority: taskPriority.value as Priority,
//     date: Date(),
//     status: 0
//   }
//    allTasks.push(date);
//    console.log(allTasks);
//    save()
// }) 

function save() {
  localStorage.setItem("Tasks", JSON.stringify(allTasks))

}
function creatCardTask(task: Task , index :number) {
  const card = document.createElement("div")

  card.innerHTML = ` <div
              class="flex-1 flex flex-col gap-4 overflow-y-auto pr-1 -mr-1"
              id="tasksTodo"
            >
              <div
                class="group bg-white rounded-xl p-4 shadow-sm border border-slate-100 hover:shadow-md hover:border-slate-200 transition-all duration-200 ring-2 ring-red-100 border-red-200"
                data-task-id="task-1768976206449-fupvo25"
              >
                <!-- Top Bar -->
                <div class="flex items-center justify-between mb-3">
                  <div class="flex items-center gap-2">
                    <span class="w-2 h-2 rounded-full bg-slate-300"></span>
                    <span
                      class="text-[10px] font-medium text-slate-400 uppercase tracking-wider"
                      >Task #0${index +1}</span
                    >
                  </div>
                  <div
                    class="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <button
                    onclick="editTask(${task.id})"
                      class="edit-btn text-slate-400 hover:text-indigo-500 hover:bg-indigo-50 w-7 h-7 rounded-lg flex items-center justify-center transition-colors"
                      data-task-id="task-1768976206449-fupvo25"
                      title="Edit task"
                    >
                      <i
                        class="fa-solid fa-pen text-xs pointer-events-none"
                      ></i>
                    </button>
                    <button
                    onclick="deleteTask(${task.id})"
                      class="delete-btn text-slate-400 hover:text-red-500 hover:bg-red-50 w-7 h-7 rounded-lg flex items-center justify-center transition-colors"
                      data-task-id="task-1768976206449-fupvo25"
                      title="Delete task"
                    >
                      <i
                        class="fa-solid fa-trash-can text-xs pointer-events-none"
                      ></i>
                    </button>
                  </div>
                </div>

                <!-- Title -->
                <h3 class="font-semibold text-slate-800 mb-2 leading-snug">
                ${task.name}
                </h3>

                <!-- Description -->

                <p
                  class="text-slate-500 text-sm mb-4 leading-relaxed line-clamp-2"
                >
                  ${task.descreption}
                </p>

                <!-- Tags Row -->
                <div class="flex flex-wrap items-center gap-2 mb-4">
                  <!-- Priority Badge -->
                  <span
                    class="bg-blue-50 text-blue-600 text-[10px] font-semibold px-2 py-1 rounded-full flex items-center gap-1.5 uppercase tracking-wide"
                  >
                    <span class="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                    Low
                  </span>

                  <span
                    class="bg-red-100 text-red-600 text-[10px] font-semibold px-2 py-1 rounded-full uppercase tracking-wide flex items-center gap-1"
                  >
                    <i class="fa-solid fa-triangle-exclamation"></i>
                    Overdue
                  </span>
                </div>

                <!-- Meta Info -->
                <div
                  class="flex items-center gap-3 text-xs text-slate-400 pb-3 mb-3 border-b border-slate-100"
                >
                  <div class="flex items-center gap-1.5 text-red-500">
                    <i class="fa-regular fa-calendar"></i>
                    <span>Jan 21</span>
                  </div>

                  <div
                    class="flex items-center gap-1.5"
                    title="Created 1/21/2026, 8:16:46 AM"
                  >
                    <i class="fa-regular fa-clock"></i>
                    <span>1m ago</span>
                  </div>
                </div>

                <!-- Action Buttons -->
                <div class="flex flex-wrap gap-2">
                 ${task.status !== Status.todo ? `<button
                                        onclick="changeState(${task.id} , ${Status.todo})"

                     class="status-btn text-[11px] px-3 py-2 rounded-lg font-semibold transition-all duration-200 flex items-center gap-1.5 hover:scale-105 active:scale-95 bg-amber-100 text-amber-700 hover:bg-amber-200"
                    data-task-id="task-1768976206449-fupvo25"
                    data-status="in-progress"
                 >
                     <i class="fa-solid fa-play pointer-events-none"></i>
                     <span class="pointer-events-none">To Do</span>
                   </button>`: ""}
                      ${task.status !== Status.completed ? `<button
                      onclick="changeState(${task.id} , ${Status.completed})"

                     class="status-btn text-[11px] px-3 py-2 rounded-lg font-semibold transition-all duration-200 flex items-center gap-1.5 hover:scale-105 active:scale-95 bg-amber-100 text-amber-700 hover:bg-amber-200"
                    data-task-id="task-1768976206449-fupvo25"
                    data-status="in-progress"
                 >
                     <i class="fa-solid fa-play pointer-events-none"></i>
                     <span class="pointer-events-none">Completed</span>
                   </button>`: ""}

                      ${task.status !== Status.inProgress ? `<button

                      onclick="changeState(${task.id} , ${Status.inProgress})"

                     class="status-btn text-[11px] px-3 py-2 rounded-lg font-semibold transition-all duration-200 flex items-center gap-1.5 hover:scale-105 active:scale-95 bg-amber-100 text-amber-700 hover:bg-amber-200"
                    data-task-id="task-1768976206449-fupvo25"
                    data-status="in-progress"
                 >
                     <i class="fa-solid fa-play pointer-events-none"></i>
                     <span class="pointer-events-none">Start</span>
                   </button>`: ""}
               
                </div>
              </div>
            </div>`
            
  return card

}
function changeState(id: number, status: Status):void {

    const task = allTasks.find((t) => {
     

        return t.id == id;

    });

    if (task)
        task.status = status;

    save();
    render();
}






function render(): void {

  completedCol.innerHTML = '';
  inProgressCol.innerHTML = '';
  toDoCol.innerHTML = '';


  allTasks.forEach((t , index) => {
    const cardTask = creatCardTask(t , index);
    if (t.status == Status.completed) {
      completedCol.appendChild(cardTask)
    } else if (t.status == Status.inProgress) {
      inProgressCol.appendChild(cardTask)
    } else
      toDoCol.appendChild(cardTask);
  });

}
function editTask(id: number): void {
    const task = allTasks.find(t => t.id === id);
    if (!task) return;

    // خزّن الـ id
    editTaskId = id;

    // عبّي الفورم
    taskTitle.value = task.name;
    taskDescription.value = task.descreption;
    taskDate.value = task.date;
    taskPriority.value = task.priority;

    // افتح المودال
    modalOverlay?.classList.remove("hidden");
}
function deleteTask(id: number): void {
    allTasks = allTasks.filter(t => t.id !== id);
    save();
    render();
}

(window as any).deleteTask = deleteTask;

(window as any).editTask = editTask;
(window as any).changeState = changeState;
// function render() {
//   allTasks.forEach((t) => {
//     const cardTask = creatCardTask(t)
//     toDoCol.appendChild(cardTask)

//   })
// }
// function render() {
//     toDoCol.innerHTML = ""; // 🔥 مهم

//     allTasks.forEach((t) => {
//         const cardTask = creatCardTask(t);

//         toDoCol.appendChild(cardTask);
//     });
// }


//  <button
//                     class="status-btn text-[11px] px-3 py-2 rounded-lg font-semibold transition-all duration-200 flex items-center gap-1.5 hover:scale-105 active:scale-95 bg-amber-100 text-amber-700 hover:bg-amber-200"
//                     data-task-id="task-1768976206449-fupvo25"
//                     data-status="in-progress"
//                   >
//                     <i class="fa-solid fa-play pointer-events-none"></i>
//                     <span class="pointer-events-none">Start</span>
//                   </button>

//                   <button
//                     class="status-btn text-[11px] px-3 py-2 rounded-lg font-semibold transition-all duration-200 flex items-center gap-1.5 hover:scale-105 active:scale-95 bg-emerald-100 text-emerald-700 hover:bg-emerald-200"
//                     data-task-id="task-1768976206449-fupvo25"
//                     data-status="completed"
//                   >
//                     <i class="fa-solid fa-check pointer-events-none"></i>
//                     <span class="pointer-events-none">Complete</span>
//                   </button>