const Complaint = require('../models/Complain');
const { validationResult } = require('express-validator');

const fileComplaint = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }


    const complaint = new Complaint({
      subject: req.body.subject,
      description: req.body.description,
      user: req.user.userId
    });

    await complaint.save();

    res.status(201).json({
      message: 'Complaint filed successfully',
      complaint
    });

  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const getMyComplaints = async (req, res) => {
  try {
    const complaints = await Complaint.find({ user: req.user.userId })
      .sort({ createdAt: -1 });

    res.status(200).json({
      message: 'Complaints fetched successfully',
      count: complaints.length,
      complaints
    });

  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const getComplaintById = async (req, res) => {
  try {
    const complaint = await Complaint.findById(req.params.id)
      .populate('user', 'username email');

    if (!complaint) {
      return res.status(404).json({ message: 'Complaint not found' });
    }

    if (complaint.user._id.toString() !== req.user.userId && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Access denied' });
    }

    res.status(200).json({ complaint });

  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};


const getAllComplaints = async (req, res) => {
  try {
    const complaints = await Complaint.find()
      .populate('user', 'username email')
      .sort({ createdAt: -1 });

    res.status(200).json({
      message: 'All complaints fetched successfully',
      count: complaints.length,
      complaints
    });

  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const updateComplaintStatus = async (req, res) => {
  try {
    const complaint = await Complaint.findById(req.params.id);
    if (!complaint) {
      return res.status(404).json({ message: 'Complaint not found' });
    }

    if (complaint.status === 'completed' && req.body.status==='in-progress') {
      returnres.status(400).json({ message: 'Cannot change status back to in-progress once completed' });
    }
    else if(complaint.status === 'completed' && req.body.status==='pending') {
      return res.status(400).json({ message: 'Cannot change status back to pending once completed' });
    }
    else if(complaint.status === 'in-progress' && req.body.status==='pending') {
      return res.status(400).json({ message: 'Cannot change status back to pending once in-progress' });
    }
    else{
      complaint.status = req.body.status;
      await complaint.save();
    }
    res.status(200).json({
      message: 'Complaint status updated',
      complaint
    });

  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const deleteComplaint = async (req, res) => {
  try {
    const complaint = await Complaint.findById(req.params.id);
    if (!complaint) {
      return res.status(404).json({ message: 'Complaint not found' });
    }

    await complaint.deleteOne();

    res.status(200).json({ message: 'Complaint deleted successfully' });

  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = {
  fileComplaint,
  getMyComplaints,
  getComplaintById,
  getAllComplaints,
  updateComplaintStatus,
  deleteComplaint
};