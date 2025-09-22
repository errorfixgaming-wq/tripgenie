async function login(event) {
  event.preventDefault();
  let username = document.getElementById("username").value;
  let password = document.getElementById("password").value;

  const res = await fetch("http://localhost:5000/api/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password })
  });
  const data = await res.json();

  if (res.ok) {
    localStorage.setItem("token", data.token);
    window.location.href = "home.html";
  } else {
    alert(data.error);
  }
}

async function signup(event) {
  event.preventDefault();
  let newUsername = document.getElementById("newUsername").value;
  let newEmail = document.getElementById("newEmail").value;
  let newPassword = document.getElementById("newPassword").value;

  const res = await fetch("http://localhost:5000/api/auth/signup", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username: newUsername, email: newEmail, password: newPassword })
  });
  const data = await res.json();

  if (res.ok) {
    alert("Signup successful, please login!");
    window.location.href = "login.html";
  } else {
    alert(data.error);
  }
}
