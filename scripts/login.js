const form = document.getElementById("login-form");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const storedUser = JSON.parse(localStorage.getItem("user"));

  if (!storedUser) {
    alert("No user found. Please signup first.");
    return;
  }

  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  if (email === storedUser.email && password === storedUser.password) {
    alert("Login Successful!");
    localStorage.setItem("loggedIn", true);
    window.location.href = "todos.html";
  } else {
    alert("Invalid Credentials");
  }
});
