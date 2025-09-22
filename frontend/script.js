// Simple demo "database"
let demoUser = {
  username: "user",
  password: "1234"
};

// Login Function
function login(event) {
  event.preventDefault();
  let username = document.getElementById("username").value;
  let password = document.getElementById("password").value;
  fetch("http://localhost:5000/api/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password })
  })
    .then(res => res.json())
    .then(data => {
      if (data.token) {
        alert("Login successful! Redirecting...");
        window.location.href = "home.html";
      } else {
        alert(data.error || "Invalid credentials. Try again!");
      }
    })
    .catch(() => alert("Server error. Try again later."));
}

// Signup Function
function signup(event) {
  event.preventDefault();
  let newUsername = document.getElementById("newUsername").value;
  let newEmail = document.getElementById("newEmail").value;
  let newPassword = document.getElementById("newPassword").value;
  fetch("http://localhost:5000/api/auth/signup", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username: newUsername, email: newEmail, password: newPassword })
  })
    .then(res => res.json())
    .then(data => {
      if (data.message === "Account created") {
        alert("Account created successfully! Please log in.");
        window.location.href = "login.html";
      } else {
        alert(data.error || "Signup failed. Try again!");
      }
    })
    .catch(() => alert("Server error. Try again later."));
}

// Guest Function
function guest() {
  alert("Entering Guest Mode 🚀");
  window.location.href = "home.html";
}

// Logout Function
function logout() {
  alert("Logging out...");
  window.location.href = "login.html";
}

// --------------------
// Quick Tips & Quote & Weather
// --------------------
const tips = [
  "✨ Did you know? Our AI coach can generate trips in seconds!",
  "🌍 Explore hidden gems with Destination Discovery.",
  "💰 Keep your wallet happy with smart Budget Tracking.",
  "🚦 Avoid delays with real-time Live Traffic updates.",
  "🗓️ Relive memories with our Photo Calendar feature.",
  "🏥 Stay safe! Find nearby hospitals & medical stores quickly."
];

const quotes = [
  "“Travel is the only thing you buy that makes you richer.”",
  "“The world is a book and those who do not travel read only one page.”",
  "“Not all those who wander are lost.”",
  "“Collect moments, not things.”",
  "“To travel is to live.”",
  "“Adventure is worthwhile.”"
];

// Show Random Quick Tip, Quote, and Weather on Home page
window.addEventListener("DOMContentLoaded", () => {
  // Quick Tip
  const tipBox = document.querySelector(".quick-tip");
  if (tipBox) {
    tipBox.textContent = tips[Math.floor(Math.random() * tips.length)];
  }

  // Quote
  const quoteBox = document.getElementById("quote");
  if (quoteBox) {
    quoteBox.textContent = quotes[Math.floor(Math.random() * quotes.length)];
  }

  // Weather (simulated)
  const weatherBox = document.getElementById("weather");
  if (weatherBox) {
    const weatherOptions = [
      "☀️ Sunny, 25°C",
      "⛅ Partly Cloudy, 22°C",
      "🌧️ Light Rain, 18°C",
      "🌤️ Clear Skies, 20°C",
      "❄️ Snowy, -2°C"
    ];
    weatherBox.textContent = weatherOptions[Math.floor(Math.random() * weatherOptions.length)];
  }
});
