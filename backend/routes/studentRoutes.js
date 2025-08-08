
import express from 'express';
import { getStudents, addOrUpdateStudent } from '../controllers/studentController.js';
const router = express.Router();

// Get all students
router.get('/', getStudents);

// Add or update student
router.post('/', addOrUpdateStudent);

export default router;
