const express = require("express");
const jwt = require("jsonwebtoken");

const app = express();
app.use(express.json());

let users = []; // better name than user[]
const SECRET_KEY = "h3r8t45reorh8ehdeh";

app.get("/", (req, res) => {
  res.sendFile(__dirname + "/public/index.html");
});

// Signup
app.post("/signUp", (req, res) => {
  const { username, password } = req.body;

  if (users.find((u) => u.username === username)) {
    return res.json({ msg: "User already exists" });
  }

  users.push({ username, password }); // For demo only; in real app, hash passwords
  return res.json({ msg: "You are signed up" });
});

// Signin
app.post("/signin", (req, res) => {
  const { username, password } = req.body;

  const user = users.find(
    (u) => u.username === username && u.password === password
  );

  if (!user) {
    return res.json({ msg: "Invalid credentials" });
  }

  const token = jwt.sign({ username }, SECRET_KEY, { expiresIn: "1h" }); // safer
  res.json({ token });
});

// Protected route
app.get("/me", (req, res) => {
  const token = req.headers["authorization"]; // e.g., "Bearer TOKEN"
  if (!token) return res.status(401).json({ msg: "No token provided" });

  try {
    const decoded = jwt.verify(token.split(" ")[1], SECRET_KEY);
    res.json({ username: decoded.username });
  } catch (err) {
    res.status(401).json({ msg: "Invalid token" });
  }
});

app.listen(3000, () => {
  console.log("Server running at 3000");
});
