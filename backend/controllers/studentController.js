
import Student from '../models/Student.js';

// Get all students
export const getStudents = async (req, res) => {
  try {
    const students = await Student.find();
    res.json(students);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

// Add or update student by rollNo
export const addOrUpdateStudent = async (req, res) => {
  const { name, rollNo, grade, attendance, remarks } = req.body;
  if (!name || !rollNo || !grade || !attendance) {
    return res.status(400).json({ message: 'All fields except remarks are required' });
  }
  try {
    let student = await Student.findOne({ rollNo });
    if (student) {
      student.name = name;
      student.grade = grade;
      student.attendance = attendance;
      student.remarks = remarks;
      await student.save();
      return res.json(student);
    } else {
      student = new Student({ name, rollNo, grade, attendance, remarks });
      await student.save();
      return res.status(201).json(student);
    }
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};
