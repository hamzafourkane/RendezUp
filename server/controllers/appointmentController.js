const Appointment = require('../models/Appointment');
const Service = require('../models/Service');

// @desc    Get appointments with filtering & role scoping
// @route   GET /api/appointments
// @access  Private
exports.getAppointments = async (req, res, next) => {
  try {
    let query = {};

    // Role-based scoping
    if (req.user.role === 'client') {
      query.client = req.user.id;
    } else if (req.user.role === 'provider') {
      query.provider = req.user.id;
    }
    // Admin can view all or filter by query params
    if (req.query.status) {
      query.status = req.query.status.toUpperCase();
    }
    if (req.query.providerId) {
      query.provider = req.query.providerId;
    }
    if (req.query.clientId) {
      query.client = req.query.clientId;
    }
    if (req.query.date) {
      const searchDate = new Date(req.query.date);
      const nextDay = new Date(searchDate);
      nextDay.setDate(nextDay.getDate() + 1);
      query.date = { $gte: searchDate, $lt: nextDay };
    }

    const appointments = await Appointment.find(query)
      .populate('client', 'name email phone avatar')
      .populate('provider', 'name email speciality avatar')
      .populate('service', 'name duration price category')
      .sort({ date: 1, timeSlot: 1 });

    res.status(200).json({
      success: true,
      count: appointments.length,
      appointments,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single appointment by ID
// @route   GET /api/appointments/:id
// @access  Private
exports.getAppointmentById = async (req, res, next) => {
  try {
    const appointment = await Appointment.findById(req.params.id)
      .populate('client', 'name email phone avatar')
      .populate('provider', 'name email speciality avatar')
      .populate('service', 'name duration price category');

    if (!appointment) {
      return res.status(404).json({
        success: false,
        message: 'Appointment not found',
      });
    }

    // Ensure authorized user
    if (
      req.user.role !== 'admin' &&
      appointment.client._id.toString() !== req.user.id &&
      appointment.provider._id.toString() !== req.user.id
    ) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to view this appointment',
      });
    }

    res.status(200).json({
      success: true,
      appointment,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create a new appointment
// @route   POST /api/appointments
// @access  Private
exports.createAppointment = async (req, res, next) => {
  try {
    const { provider, service, date, timeSlot, meetingType, location, notes } = req.body;

    // Check service validity & price
    const serviceDoc = await Service.findById(service);
    if (!serviceDoc) {
      return res.status(404).json({
        success: false,
        message: 'Selected service was not found',
      });
    }

    // Client is either specified by admin or set to logged-in user
    const clientId = req.user.role === 'admin' && req.body.client ? req.body.client : req.user.id;

    // Check conflict for provider at same date and timeslot
    const parsedDate = new Date(date);
    parsedDate.setHours(0, 0, 0, 0);

    const existingConflict = await Appointment.findOne({
      provider,
      date: {
        $gte: parsedDate,
        $lt: new Date(parsedDate.getTime() + 24 * 60 * 60 * 1000),
      },
      timeSlot,
      status: { $in: ['PENDING', 'CONFIRMED'] },
    });

    if (existingConflict) {
      return res.status(400).json({
        success: false,
        message: `This time slot (${timeSlot}) is already booked for this provider on this date.`,
      });
    }

    const appointment = await Appointment.create({
      client: clientId,
      provider,
      service,
      date: new Date(date),
      timeSlot,
      meetingType: meetingType || 'In-Person',
      location: location || 'Main Office',
      notes: notes || '',
      price: serviceDoc.price,
      status: 'PENDING',
    });

    const populated = await Appointment.findById(appointment._id)
      .populate('client', 'name email phone avatar')
      .populate('provider', 'name email speciality avatar')
      .populate('service', 'name duration price category');

    res.status(201).json({
      success: true,
      appointment: populated,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update appointment status (CONFIRMED, CANCELLED, COMPLETED)
// @route   PATCH /api/appointments/:id/status
// @access  Private (Provider or Admin)
exports.updateAppointmentStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    const allowed = ['PENDING', 'CONFIRMED', 'CANCELLED', 'COMPLETED'];

    if (!allowed.includes(status)) {
      return res.status(400).json({
        success: false,
        message: `Invalid status. Choose from: ${allowed.join(', ')}`,
      });
    }

    let appointment = await Appointment.findById(req.params.id);
    if (!appointment) {
      return res.status(404).json({
        success: false,
        message: 'Appointment not found',
      });
    }

    // Role check: Clients can only CANCEL their own pending appointments
    if (req.user.role === 'client') {
      if (appointment.client.toString() !== req.user.id) {
        return res.status(403).json({ success: false, message: 'Not authorized' });
      }
      if (status !== 'CANCELLED') {
        return res.status(403).json({
          success: false,
          message: 'Clients can only request cancellation',
        });
      }
    }

    appointment.status = status;
    await appointment.save();

    res.status(200).json({
      success: true,
      appointment,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete / Cancel appointment
// @route   DELETE /api/appointments/:id
// @access  Private
exports.deleteAppointment = async (req, res, next) => {
  try {
    const appointment = await Appointment.findById(req.params.id);

    if (!appointment) {
      return res.status(404).json({
        success: false,
        message: 'Appointment not found',
      });
    }

    if (
      req.user.role !== 'admin' &&
      appointment.client.toString() !== req.user.id &&
      appointment.provider.toString() !== req.user.id
    ) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this appointment',
      });
    }

    await appointment.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Appointment deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};
