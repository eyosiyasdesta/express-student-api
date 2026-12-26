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
// get method to get a student by id and return 404 if not found
app.get("/api/students/:id", (req, res) => {
  const student = students.find((s) => s.id === Number(req.params.id));

  if (!student) {
    return res.status(404).json({ error: "Student not found" });
  }

  res.status(200).json(student);
});
// put method to update a student by id and return 404 if not found
app.put("/api/students/:id", (req, res) => {
  const student = students.find((s) => s.id === Number(req.params.id));

  if (!student) {
    return res.status(404).json({ error: "Student not found" });
  }

  const { name } = req.body;
  if (typeof name !== "string" || !name.trim()) {
    return res.status(400).json({ error: "name is required" });
  }

  student.name = name.trim();
  res.status(200).json(student);
});
// delete method to delete a student by id and return 404 if not found
app.delete("/api/students/:id", (req, res) => {
  const index = students.findIndex((s) => s.id === Number(req.params.id));

  if (index === -1) {
    return res.status(404).json({ error: "Student not found" });
  }

  const [removed] = students.splice(index, 1);
  res.status(200).json({ message: "Student deleted", student: removed });
});
app.listen(PORT, () => {
  console.log("Server running at http://localhost:" + PORT);
});
