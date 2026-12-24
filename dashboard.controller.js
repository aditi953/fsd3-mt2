const { Complaint, COMPLAINT_CATEGORIES } = require('../models/Complaint');

// GET /api/dashboard - Dynamic complaint statistics from MongoDB
const getDashboardStats = async (req, res) => {
  try {
    const [
      totalComplaints,
      pendingComplaints,
      inProgressComplaints,
      resolvedComplaints,
      categoryCounts,
      recentComplaints,
    ] = await Promise.all([
      Complaint.countDocuments(),
      Complaint.countDocuments({ status: 'Pending' }),
      Complaint.countDocuments({ status: 'In Progress' }),
      Complaint.countDocuments({ status: 'Resolved' }),
      Complaint.aggregate([
        { $group: { _id: '$category', count: { $sum: 1 } } },
      ]),
      Complaint.find().sort({ createdAt: -1 }).limit(5),
    ]);

    const categoryMap = new Map(
      categoryCounts.map((item) => [item._id, item.count])
    );

    const categoryBreakdown = COMPLAINT_CATEGORIES.map((category) => ({
      category,
      count: categoryMap.get(category) || 0,
    }));

    return res.status(200).json({
      success: true,
      data: {
        totalComplaints,
        pendingComplaints,
        inProgressComplaints,
        resolvedComplaints,
        categoryBreakdown,
        recentComplaints,
      },
    });
  } catch (error) {
    console.error('Error fetching dashboard stats:', error);
    return res.status(500).json({
      success: false,
      message: 'Server error while fetching dashboard statistics',
    });
  }
};

module.exports = {
  getDashboardStats,
};
