const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please provide service name'],
      trim: true,
      maxlength: [100, 'Service name cannot exceed 100 characters'],
    },
    description: {
      type: String,
      default: '',
      trim: true,
    },
    category: {
      type: String,
      required: [true, 'Please provide a category'],
      default: 'General',
      enum: ['Consultation', 'Legal', 'Medical', 'Coaching', 'Technical', 'General', 'Design'],
    },
    duration: {
      type: Number,
      required: [true, 'Please provide duration in minutes'],
      default: 30, // in minutes
    },
    price: {
      type: Number,
      required: [true, 'Please provide service price'],
      default: 0,
    },
    provider: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Service', serviceSchema);
