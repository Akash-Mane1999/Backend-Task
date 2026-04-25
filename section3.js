//1
// server.js
const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("Server is running 🚀");
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});

//2
//express.json() - Parses JSON request body
//express.urlencoded() - Parses form data
//morgan() - Logs HTTP requests

//3
const express = require("express");
const app = express();

app.use(express.json());

app.post("/submit", (req, res) => {
  const { name, email } = req.body;

  res.json({
    message: "Data received",
    name,
    email
  });
});

app.listen(3000);


//4
// It is a Built-in middleware in Express
//Converts incoming JSON data → JavaScript object
//Allows access using req.body

//5
//Routing  handles different URLs with different logic
const express = require("express");
const app = express();

// GET route
app.get("/", (req, res) => {
  res.send("Home Page");
});

// POST route
app.post("/user", (req, res) => {
  res.send("User created");
});

// Dynamic route
app.get("/user/:id", (req, res) => {
  res.send("User ID: " + req.params.id);
});

app.listen(3000);

