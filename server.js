const express = require('express');

const app = express();
const PORT = 3000;

app.use(express.json());

let students = [
  {
    id: 1,
    name: "Abel Mesfin",
    email: "abel@gmail.com",
    course: "Backend"
  },
  {
    id: 2,
    name: "Hanan Tesfaye",
    email: "hanan@gmail.com",
    course: "Data Science"
  }
];

let nextId = 3;

app.get('/api/students', (req, res) => {
  res.status(200).json({
    success: true,
    message: "Students retrieved successfully",
    data: students
  });
});

app.get('/api/students/:id', (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({
      success: false,
      message: "Invalid student ID"
    });
  }

  const student = students.find(student => student.id === id);

  if (!student) {
    return res.status(404).json({
      success: false,
      message: "Student not found"
    });
  }

  res.status(200).json({
    success: true,
    message: "Student retrieved successfully",
    data: student
  });
});

app.post('/api/students', (req, res) => {
  const { name, email, course } = req.body;

  if (
    typeof name !== 'string' || !name.trim() ||
    typeof email !== 'string' || !email.trim() ||
    typeof course !== 'string' || !course.trim()
  ) {
    return res.status(400).json({
      success: false,
      message: "Name, email, and course are required"
    });
  }

  const existingStudent = students.find(
    student => student.email.toLowerCase() === email.trim().toLowerCase()
  );

  if (existingStudent) {
    return res.status(409).json({
      success: false,
      message: "A student with this email already exists"
    });
  }

  const newStudent = {
    id: nextId++,
    name: name.trim(),
    email: email.trim(),
    course: course.trim()
  };

  students.push(newStudent);

  res.status(201).json({
    success: true,
    message: "Student created successfully",
    data: newStudent
  });
});

app.put('/api/students/:id', (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({
      success: false,
      message: "Invalid student ID"
    });
  }

  const student = students.find(student => student.id === id);

  if (!student) {
    return res.status(404).json({
      success: false,
      message: "Student not found"
    });
  }

  const { name, email, course } = req.body;

  if (
    typeof name !== 'string' || !name.trim() ||
    typeof email !== 'string' || !email.trim() ||
    typeof course !== 'string' || !course.trim()
  ) {
    return res.status(400).json({
      success: false,
      message: "Name, email, and course are required"
    });
  }

  const existingStudent = students.find(
    item =>
      item.email.toLowerCase() === email.trim().toLowerCase() &&
      item.id !== id
  );

  if (existingStudent) {
    return res.status(409).json({
      success: false,
      message: "Another student already uses this email"
    });
  }

  student.name = name.trim();
  student.email = email.trim();
  student.course = course.trim();

  res.status(200).json({
    success: true,
    message: "Student updated successfully",
    data: student
  });
});

app.delete('/api/students/:id', (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({
      success: false,
      message: "Invalid student ID"
    });
  }

  const studentIndex = students.findIndex(
    student => student.id === id
  );

  if (studentIndex === -1) {
    return res.status(404).json({
      success: false,
      message: "Student not found"
    });
  }

  const deletedStudent = students.splice(studentIndex, 1)[0];

  res.status(200).json({
    success: true,
    message: "Student deleted successfully",
    data: deletedStudent
  });
});

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "API endpoint not found"
  });
});

app.use((err, req, res, next) => {
  console.error(err);

  res.status(500).json({
    success: false,
    message: "Internal server error"
  });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});