const form = document.querySelector("#todoForm");
const input = document.querySelector("#todoInput");
const list = document.querySelector("#todoList");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  
  if (task === "") return;  //If the task is empty, stop the function immediately.

  const task = input.value;             // input.value.trim()  you can use this also for removes spaces from the beginning and end:  eg : "   Learn JavaScript   "

  const li = document.createElement("li");

  li.innerText = task;

  list.append(li); //means put the whole task inside the Todo list.

  const deleteBtn = document.createElement("button");

  deleteBtn.innerText = "Delete";

  li.append(deleteBtn); //means put Delete inside the task.

  deleteBtn.addEventListener("click", () => {
    li.remove();
  });

  input.value = "";

});


// list.addEventListener("click", (e) => {

//     if (e.target.tagName === "BUTTON") {
//         e.target.parentElement.remove();
//     }

// });
