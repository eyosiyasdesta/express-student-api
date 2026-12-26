const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.json());

let students = [
  { id: 1, name: "Abel" },
  { id: 2, name: "Hana" },
];
let nextId = 3;

app.get("/", (req, res) => {
  res.send("Student API is running");
});

app.get("/api/students", (req, res) => {
  res.status(200).json(students);
});

app.listen(PORT, () => {
  console.log("Server running at http://localhost:" + PORT);
});
