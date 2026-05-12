const Application = require('../models/Application');
const User = require('../models/User');

// Admin: Dashboard Stats
exports.getAdminDashboardStats = async (req, res) => {
    try {
        const totalStudents = await User.countDocuments({ role: 'student' });
        
        // Placed vs Non-Placed based on application status 'Selected'
        const selectedApplications = await Application.find({ status: 'Selected' }).distinct('student');
        const placedStudentsCount = selectedApplications.length;
        const nonPlacedStudentsCount = totalStudents - placedStudentsCount;

        const totalApplications = await Application.countDocuments();
        const pendingApplications = await Application.countDocuments({ status: 'Pending' });

        res.json({
            totalStudents,
            placedStudentsCount,
            nonPlacedStudentsCount,
            totalApplications,
            pendingApplications
        });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// Student: Dashboard Stats
exports.getStudentDashboardStats = async (req, res) => {
    try {
        const totalApplied = await Application.countDocuments({ student: req.user.id });
        const selected = await Application.countDocuments({ student: req.user.id, status: 'Selected' });
        const pending = await Application.countDocuments({ student: req.user.id, status: 'Pending' });
        const rejected = await Application.countDocuments({ student: req.user.id, status: 'Rejected' });

        res.json({
            totalApplied,
            selected,
            pending,
            rejected
        });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};
