const Issue = require('../models/Issue');

const createIssue = async (req, res) => {
  try {
    const { title, description, location, status } = req.body;

    if (!title || !description || !location) {
      return res.status(400).json({ message: 'Please fill all required fields' });
    }

    const issue = await Issue.create({
      title,
      description,
      location,
      status: status || 'Pending',
      image: req.file ? `/uploads/${req.file.filename}` : '',
      createdBy: req.user._id,
    });

    res.status(201).json(issue);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getIssues = async (req, res) => {
  try {
    const issues = await Issue.find({})
      .populate('createdBy', 'name email')
      .sort({ createdAt: -1 });
    res.json(issues);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};



module.exports = { createIssue, getIssues };
