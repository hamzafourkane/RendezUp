const mongoose = require('mongoose');

const appointmentSchema = new mongoose.Schema(
  {
    client: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Appointment must have a client'],
    },
    provider: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Appointment must have a provider/specialist'],
    },
    service: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Service',
      required: [true, 'Appointment must be linked to a service'],
    },
    date: {
      type: Date,
      required: [true, 'Please provide an appointment date'],
    },
    timeSlot: {
      type: String,
      required: [true, 'Please specify a time slot (e.g., 10:00 AM)'],
      trim: true,
    },
    status: {
      type: String,
      enum: ['PENDING', 'CONFIRMED', 'CANCELLED', 'COMPLETED'],
      default: 'PENDING',
    },
    meetingType: {
      type: String,
      enum: ['In-Person', 'Online', 'Phone'],
      default: 'In-Person',
    },
    location: {
      type: String,
      default: 'Main Office',
    },
    notes: {
      type: String,
      default: '',
    },
    price: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

// Indexes to speed up queries by date, status, client and provider
appointmentSchema.index({ client: 1, date: 1 });
appointmentSchema.index({ provider: 1, date: 1 });
appointmentSchema.index({ status: 1 });

module.exports = mongoose.model('Appointment', appointmentSchema);
