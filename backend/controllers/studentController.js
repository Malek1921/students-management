const pool = require("../config/db");

// VALIDATION
function validateStudent(student_code, full_name, grade) {
  if (!/^\d{5}$/.test(student_code)) {
    return "Student ID must be a 5-digit number";
  }

  if (full_name.length < 2 || full_name.length > 100) {
    return "Full name must be between 2 and 100 characters";
  }

  if (grade !== null && (Number.isNaN(grade) || grade < 0 || grade > 100)) {
    return "Grade must be a number between 0 and 100";
  }

  return null;
}

// GRADE CHECK
function parseGrade(grade) {
  if (grade === "" || grade === null || grade === undefined) {
    return null;
  }
  return Number(grade);
}

// ROUTE ID CHECK
function isValidId(id) {
  return Number.isInteger(Number(id)) && Number(id) > 0;
}

// SEARCH
const getStudents = async (req, res) => {
  try {
    const search = req.query.search || "";

    const result = await pool.query(
      `SELECT * FROM students
       WHERE full_name ILIKE $1 OR student_code ILIKE $1
       ORDER BY id`,
      [`%${search}%`]
    );

    res.status(200).json(result.rows);
  } catch {
    res.status(500).json({ message: "Failed to fetch students" });
  }
};

// GET: GETTING ONE STUDENT
const getStudentById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!isValidId(id)) {
      return res.status(400).json({ message: "Invalid student ID" });
    }

    const result = await pool.query("SELECT * FROM students WHERE id = $1", [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Student not found" });
    }

    res.status(200).json(result.rows[0]);
  } catch {
    res.status(500).json({ message: "Failed to fetch student" });
  }
};

// POST:SUBMITTING A STUDENT
const createStudent = async (req, res) => {
  try {
    const student_code = String(req.body.student_code || "").trim();
    const full_name = String(req.body.full_name || "").trim();
    const grade = parseGrade(req.body.grade);

    const error = validateStudent(student_code, full_name, grade);
    if (error) {
      return res.status(400).json({ message: error });
    }

    const result = await pool.query(
      `INSERT INTO students (student_code, full_name, grade)
       VALUES ($1, $2, $3)
       RETURNING *`,
      [student_code, full_name, grade]
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    if (err.code === "23505") {
      return res.status(409).json({ message: "Student ID already exists" });
    }
    res.status(500).json({ message: "Failed to create student" });
  }
};

// PUT: EDITING A STUDENT
const updateStudent = async (req, res) => {
  try {
    const { id } = req.params;
    if (!isValidId(id)) {
      return res.status(400).json({ message: "Invalid student ID" });
    }

    const student_code = String(req.body.student_code || "").trim();
    const full_name = String(req.body.full_name || "").trim();
    const grade = parseGrade(req.body.grade);

    const error = validateStudent(student_code, full_name, grade);
    if (error) {
      return res.status(400).json({ message: error });
    }

    const result = await pool.query(
      `UPDATE students
       SET student_code = $1, full_name = $2, grade = $3
       WHERE id = $4
       RETURNING *`,
      [student_code, full_name, grade, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Student not found" });
    }

    res.status(200).json(result.rows[0]);
  } catch (err) {
    if (err.code === "23505") {
      return res.status(409).json({ message: "Student ID already exists" });
    }
    res.status(500).json({ message: "Failed to update student" });
  }
};

// DELETE A STUDENT
const deleteStudent = async (req, res) => {
  try {
    const { id } = req.params;
    if (!isValidId(id)) {
      return res.status(400).json({ message: "Invalid student ID" });
    }

    const result = await pool.query(
      "DELETE FROM students WHERE id = $1 RETURNING *",
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Student not found" });
    }

    res.status(200).json({ message: "Student deleted", student: result.rows[0] });
  } catch {
    res.status(500).json({ message: "Failed to delete student" });
  }
};

module.exports = {
  getStudents,
  getStudentById,
  createStudent,
  updateStudent,
  deleteStudent,
};
