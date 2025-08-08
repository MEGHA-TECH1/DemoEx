
import mongoose from 'mongoose';

const studentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  rollNo: { type: String, required: true, unique: true },
  grade: { type: String, required: true },
  attendance: { type: String, required: true },
  remarks: { type: String }
});

const Student = mongoose.model('Student', studentSchema);
export default Student;
