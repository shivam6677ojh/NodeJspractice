const express = require("express");
const session = require("express-session");

const app = express();

app.use(express.urlencoded({ extended: true }));

// Session setup
app.use(
  session({
    secret: "secretkey",
    resave: false,
    saveUninitialized: true,
  })
);

// 🔐 Middleware to protect routes
function authMiddleware(req, res, next) {
  if (req.session.isLoggedIn) {
    next(); // allow access
  } else {
    res.redirect("/login");
  }
}

// ---- Routes ----

// Login page
app.get("/login", (req, res) => {
  res.send(`
    <h2>Login</h2>
    <form method="POST" action="/login">
      <input placeholder="username" name="username" />
      <input placeholder="password" name="password" type="password" />
      <button>Login</button>
    </form>
  `);
});

// Handle login
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  // simple check (normally from DB)
  if (username === "admin" && password === "123") {
    req.session.isLoggedIn = true;
    res.redirect("/home");
  } else {
    res.send("Invalid login");
  }
});

// 🏠 Protected Home Page

app.get("/home", authMiddleware, (req, res) => {
  res.send("<h1>Welcome to Home Page 🎉</h1>");
});

// Logout
app.get("/logout", (req, res) => {
  req.session.destroy();
  res.redirect("/login");
});

app.listen(3000, () => console.log("Server running on http://localhost:3000"));
