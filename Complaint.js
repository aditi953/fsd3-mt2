const mongoose = require('mongoose');

const COMPLAINT_CATEGORIES = [
  'Classroom',
  'Laboratory',
  'Library',
  'Washroom',
  'Electricity',
  'Internet',
  'Other',
];

const COMPLAINT_STATUSES = ['Pending', 'In Progress', 'Resolved'];

const complaintSchema = new mongoose.Schema(
  {
    studentName: {
      type: String,
      required: [true, 'Student name is required'],
      trim: true,
      minlength: [2, 'Student name must be at least 2 characters long'],
      maxlength: [100, 'Student name cannot exceed 100 characters'],
    },
    rollNumber: {
      type: String,
      required: [true, 'Roll number is required'],
      trim: true,
      minlength: [3, 'Roll number must be at least 3 characters long'],
      maxlength: [30, 'Roll number cannot exceed 30 characters'],
    },
    email: {
      type: String,
      required: [true, 'Email address is required'],
      trim: true,
      lowercase: true,
      match: [
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        'Please provide a valid email address',
      ],
    },
    category: {
      type: String,
      required: [true, 'Complaint category is required'],
      enum: {
        values: COMPLAINT_CATEGORIES,
        message: '{VALUE} is not a valid category',
      },
    },
    location: {
      type: String,
      required: [true, 'Location is required'],
      trim: true,
      minlength: [2, 'Location must be at least 2 characters long'],
      maxlength: [150, 'Location cannot exceed 150 characters'],
    },
    description: {
      type: String,
      required: [true, 'Complaint description is required'],
      trim: true,
      minlength: [10, 'Description must be at least 10 characters long'],
      maxlength: [1000, 'Description cannot exceed 1000 characters'],
    },
    status: {
      type: String,
      required: true,
      enum: {
        values: COMPLAINT_STATUSES,
        message: '{VALUE} is not a valid status',
      },
      default: 'Pending',
    },
  },
  {
    timestamps: true,
    collection: 'complaints',
  }
);

complaintSchema.index({ rollNumber: 1 });
complaintSchema.index({ category: 1, status: 1 });

const Complaint = mongoose.model('Complaint', complaintSchema);

module.exports = {
  Complaint,
  COMPLAINT_CATEGORIES,
  COMPLAINT_STATUSES,
};
