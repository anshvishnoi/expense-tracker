function login() {
  const username = document.getElementById("username").value;

  if (username === "") {
    alert("Enter your name");
    return;
  }

  localStorage.setItem("expenseUser", username);
  window.location.href = "index.html";
}