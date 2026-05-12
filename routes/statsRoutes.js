const express = require('express');
const router = express.Router();
const statsController = require('../controllers/statsController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.get('/admin', protect, authorize('admin'), statsController.getAdminDashboardStats);
router.get('/student', protect, authorize('student'), statsController.getStudentDashboardStats);

module.exports = router;
