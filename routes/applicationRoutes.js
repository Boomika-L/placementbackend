const express = require('express');
const router = express.Router();
const applicationController = require('../controllers/applicationController');
const { protect, authorize } = require('../middleware/authMiddleware');

// Student: Apply for a job
router.post('/:id/apply', protect, authorize('student'), applicationController.applyJob);

// Student: Get my applications
router.get('/my-applications', protect, authorize('student'), applicationController.getMyApplications);

// Admin: Get applications for a job
router.get('/job/:id', protect, authorize('admin'), applicationController.getJobApplications);

// Admin: Update status
router.put('/:id/status', protect, authorize('admin'), applicationController.updateApplicationStatus);

module.exports = router;
