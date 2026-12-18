const form = document.querySelector("#todoForm");
const input = document.querySelector("#todoInput");
const list = document.querySelector("#todoList");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const task = input.value.trim();

  if (task === "") return;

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
