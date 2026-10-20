const Appointment = require('../models/Appointment');
const User = require('../models/User');
const Service = require('../models/Service');

// @desc    Get dashboard metrics, KPIs, and chart data for RendezUp
// @route   GET /api/dashboard/stats
// @access  Private (Admin or Provider)
exports.getDashboardStats = async (req, res, next) => {
  try {
    const isProvider = req.user.role === 'provider';
    const filter = isProvider ? { provider: req.user.id } : {};

    // 1. Core KPIs
    const [
      totalAppointments,
      pendingCount,
      confirmedCount,
      completedCount,
      cancelledCount,
      totalClients,
      totalProviders,
    ] = await Promise.all([
      Appointment.countDocuments(filter),
      Appointment.countDocuments({ ...filter, status: 'PENDING' }),
      Appointment.countDocuments({ ...filter, status: 'CONFIRMED' }),
      Appointment.countDocuments({ ...filter, status: 'COMPLETED' }),
      Appointment.countDocuments({ ...filter, status: 'CANCELLED' }),
      User.countDocuments({ role: 'client' }),
      User.countDocuments({ role: 'provider' }),
    ]);

    // 2. Revenue calculation
    const revenueAgg = await Appointment.aggregate([
      { $match: { ...filter, status: { $in: ['CONFIRMED', 'COMPLETED'] } } },
      { $group: { _id: null, totalRevenue: { $sum: '$price' } } },
    ]);
    const totalRevenue = revenueAgg.length > 0 ? revenueAgg[0].totalRevenue : 0;

    // 3. Weekly Appointments Data (For ApexCharts Bar / Line charts)
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 6);
    sevenDaysAgo.setHours(0, 0, 0, 0);

    const weeklyAgg = await Appointment.aggregate([
      {
        $match: {
          ...filter,
          date: { $gte: sevenDaysAgo },
        },
      },
      {
        $group: {
          _id: { $dateToString: { format: '%Y-%m-%d', date: '$date' } },
          count: { $sum: 1 },
          revenue: { $sum: '$price' },
        },
      },
      { $sort: { _id: 1 } },
    ]);

    // 4. Status Distribution (For Pie Chart)
    const statusDistribution = [
      { status: 'Completed', count: completedCount, color: '#4318FF' },
      { status: 'Confirmed', count: confirmedCount, color: '#6AD2FF' },
      { status: 'Pending', count: pendingCount, color: '#EFF4FB' },
      { status: 'Cancelled', count: cancelledCount, color: '#E31A1A' },
    ];

    // 5. Recent 5 Appointments
    const recentAppointments = await Appointment.find(filter)
      .populate('client', 'name email avatar phone')
      .populate('provider', 'name speciality avatar')
      .populate('service', 'name price duration category')
      .sort({ createdAt: -1 })
      .limit(5);

    res.status(200).json({
      success: true,
      kpis: {
        totalAppointments,
        totalRevenue,
        pendingCount,
        confirmedCount,
        completedCount,
        cancelledCount,
        totalClients,
        totalProviders,
      },
      charts: {
        weekly: weeklyAgg,
        statusDistribution,
      },
      recentAppointments,
    });
  } catch (error) {
    next(error);
  }
};
