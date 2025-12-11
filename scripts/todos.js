import { displayTodos } from "../modules/displayTodos.js ";

// Check login status
if (!localStorage.getItem("loggedIn")) {
  alert("Please login first!");
  window.location.href = "login.html";
}

// Fetch TODOS
async function fetchTodos() {
  const res = await fetch("https://jsonplaceholder.typicode.com/todos");
  const data = await res.json();

  displayTodos(data.slice(0, 20));  // Display first 20 todos
}

fetchTodos();
