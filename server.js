const express = require("express");
const fs = require("fs");

const app = express();
const PORT = 3000;

app.use(express.json());

// Read students data
const getStudents = () => {
    try {
        const data = fs.readFileSync("students.json");
        return JSON.parse(data);
    } catch {
        return [];
    }
};

// Save students data
const saveStudents = (students) => {
    fs.writeFileSync("students.json", JSON.stringify(students, null, 2));
};

// GET all students
app.get("/students", (req, res) => {
    const students = getStudents();
    res.status(200).json(students);
});

// GET student by ID
app.get("/students/:id", (req, res) => {
    const students = getStudents();

    const student = students.find(
        s => s.id === parseInt(req.params.id)
    );

    if (!student) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    res.json(student);
});

// POST new student
app.post("/students", (req, res) => {
    const { name, age, course } = req.body;

    // Validation
    if (!name || !age || !course) {
        return res.status(400).json({
            message: "Name, age and course are required"
        });
    }

    const students = getStudents();

    const newStudent = {
        id: students.length + 1,
        name,
        age,
        course
    };

    students.push(newStudent);
    saveStudents(students);

    res.status(201).json({
        message: "Student added successfully",
        student: newStudent
    });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});