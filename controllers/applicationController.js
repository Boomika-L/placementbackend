const Application = require('../models/Application');
const Job = require('../models/Job');

// Student: Apply to a job
exports.applyJob = async (req, res) => {
    try {
        const jobId = req.params.id;
        
        // Ensure job exists
        const job = await Job.findById(jobId);
        if (!job) {
            return res.status(404).json({ message: 'Job not found' });
        }

        // Ensure user hasn't already applied
        const existingApplication = await Application.findOne({ student: req.user.id, job: jobId });
        if (existingApplication) {
            return res.status(400).json({ message: 'You have already applied for this job' });
        }

        const newApplication = new Application({
            student: req.user.id,
            job: jobId,
            status: 'Pending'
        });

        await newApplication.save();
        res.status(201).json(newApplication);

    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// Student: Get my applications
exports.getMyApplications = async (req, res) => {
    try {
        const applications = await Application.find({ student: req.user.id })
            .populate('job')
            .sort({ appliedAt: -1 });
            
        res.json(applications);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// Admin: Get applications for a specific job
exports.getJobApplications = async (req, res) => {
    try {
        // Need to verify if admin posted this job
        const job = await Job.findById(req.params.id);
        if (!job) {
            return res.status(404).json({ message: 'Job not found' });
        }

        if (job.postedBy.toString() !== req.user.id) {
            return res.status(403).json({ message: 'Not authorized to view these applications' });
        }

        const applications = await Application.find({ job: req.params.id })
            .populate('student', 'name email profile');
            
        res.json(applications);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// Admin: Update application status
exports.updateApplicationStatus = async (req, res) => {
    try {
        const { status } = req.body; // Pending, Reviewed, Selected, Rejected
        const application = await Application.findById(req.params.id).populate('job');
        
        if (!application) {
            return res.status(404).json({ message: 'Application not found' });
        }

        // Verify the admin making this request posted the job
        if (application.job.postedBy.toString() !== req.user.id) {
            return res.status(403).json({ message: 'Not authorized to update this application' });
        }

        application.status = status;
        await application.save();

        res.json(application);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};
