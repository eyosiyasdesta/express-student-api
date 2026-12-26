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
// post method to add a new student
app.post("/api/students", (req, res) => {
  const { name } = req.body;

  if (typeof name !== "string" || !name.trim()) {
    return res.status(400).json({ error: "name is required" });
  }

  const student = { id: nextId++, name: name.trim() };
  students.push(student);
  res.status(201).json(student);
});

app.listen(PORT, () => {
  console.log("Server running at http://localhost:" + PORT);
});
