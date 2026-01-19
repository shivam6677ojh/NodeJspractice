const express = require("express");
const session = require("express-session");

const app = express();

/* ---------------- CUSTOM MIDDLEWARE ---------------- */
function logger(req, res, next) {
  console.log("URL:", req.url, "| Method:", req.method);
  next();
}

app.use(logger);

/* ---------------- SESSION SETUP ---------------- */
app.use(session({
  secret: "secret123",
  resave: false,
  saveUninitialized: true
}));

/* ---------------- AUTH MIDDLEWARE ---------------- */
function checkLogin(req, res, next) {
  if (req.session.user) {
    next();
  } else {
    res.send("Please login first");
  }
}

/* ---------------- ROUTES ---------------- */

// Home
app.get("/", (req, res) => {
  res.send("Home Page");
});

// Login (creates session)
app.get("/login", (req, res) => {
  req.session.user = "Student";
  res.send("Login successful");
});

// Protected route
app.get("/dashboard", checkLogin, (req, res) => {
  res.send("Welcome to Dashboard, " + req.session.user);
});

// Logout (destroy session)
app.get("/logout", (req, res) => {
  req.session.destroy();
  res.send("Logged out successfully");
});

/* ---------------- SERVER ---------------- */
app.listen(3000, () => {
  console.log("Server running on port 3000");
});
