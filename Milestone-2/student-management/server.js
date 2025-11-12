import express from "express";

const app = express();
const PORT = 3000;

// Middleware - to read JSON data from the request body
app.use(express.json());

// Temporary database (array)
let students = [
  { id: 1, name: "Swetha", age: 22, course: "ECE" },
  { id: 2, name: "Swe", age: 21, course: "CSE" },
];

// ✅ 1. Get all students
app.get("/api/students", (req, res) => {
  res.json(students);
});

// ✅ 2. Get student by ID
app.get("/api/students/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const student = students.find(s => s.id === id);

  if (!student) {
    return res.status(404).json({ msg: "Student not found" });
  }
  res.json(student);
});

// ✅ 3. Add new student
app.post("/api/students", (req, res) => {
  const { name, age, course } = req.body;

  if (!name || !age || !course) {
    return res.status(400).json({ msg: "All fields are required" });
  }

  const newStudent = {
    id: students.length + 1,
    name,
    age,
    course,
  };

  students.push(newStudent);
  res.status(201).json({ msg: "Student added successfully", newStudent });
});

// ✅ 4. Update student (PUT)
app.put("/api/students/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const { name, age, course } = req.body;

  const student = students.find(s => s.id === id);
  if (!student) {
    return res.status(404).json({ msg: "Student not found" });
  }

  student.name = name || student.name;
  student.age = age || student.age;
  student.course = course || student.course;

  res.json({ msg: "Student updated successfully", student });
});

// ✅ 5. Delete student
app.delete("/api/students/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = students.findIndex(s => s.id === id);

  if (index === -1) {
    return res.status(404).json({ msg: "Student not found" });
  }

  students.splice(index, 1);
  res.json({ msg: "Student deleted successfully" });
});

// Root route
app.get("/", (req, res) => {
  res.send("🎓 Welcome to Student Management API");
});

// Start the server
app.listen(PORT, () => {
  console.log(`🚀 Server is running at http://localhost:${PORT}`);
});
