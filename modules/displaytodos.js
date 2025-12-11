export function displayTodos(data) {
  let container = document.getElementById("todos-container");
  container.innerHTML = "";

  data.forEach(todo => {
    let div = document.createElement("div");
    div.style.border = "1px solid #ccc";
    div.style.padding = "10px";
    div.style.margin = "10px 0";

    div.innerHTML = `
      <p><strong>${todo.title}</strong></p>
      <p>Status: ${todo.completed ? "✔️ Completed" : "❌ Not Completed"}</p>
    `;

    container.appendChild(div);
  });
}
