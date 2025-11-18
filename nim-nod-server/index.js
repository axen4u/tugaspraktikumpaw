const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// Dummy users
let users = [
  { id: 1, username: "admin", password: "123456" }
];

// REGISTER
app.post("/register", (req, res) => {
  const { username, password } = req.body;

  const exist = users.find((u) => u.username === username);
  if (exist) return res.status(400).json({ message: "Username already exists" });

  const newUser = {
    id: users.length + 1,
    username,
    password
  };

  users.push(newUser);

  res.json({ message: "Register success", user: newUser });
});

// LOGIN
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  const user = users.find((u) => u.username === username && u.password === password);

  if (!user) {
    return res.status(401).json({ message: "Invalid username or password" });
  }

  res.json({
    message: "Login success",
    user: {
      id: user.id,
      username: user.username
    }
  });
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});
