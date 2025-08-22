const mongoose = require('mongoose');
const { Schema, model } = mongoose;

const employeeLeaveSchema = new Schema({
  employeeId: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  email: { type: String, required: true },
  role: { type: String, required: true },
  designation: { type: String, required: true },
  mobile: { type: String, required: true, unique:true},
  startDate: { type: String, required: true },
  endDate: { type: String, required: true },
  reason: { type: String, required: true },
  status: { type: String, enum: ['Pending', 'Approved', 'Rejected'], default: 'Pending' }
}, { timestamps: true });

const employeeLeave = model('EmployeeLeave', employeeLeaveSchema);
module.exports = { employeeLeave };
