const express = require('express');
const router = express.Router();
const jobController = require('../controllers/jobController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.route('/')
    .get(protect, jobController.getJobs)
    .post(protect, authorize('admin'), jobController.postJob);

router.route('/:id')
    .get(protect, jobController.getJobById)
    .delete(protect, authorize('admin'), jobController.deleteJob);

module.exports = router;
