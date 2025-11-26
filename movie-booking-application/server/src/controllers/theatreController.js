const Theatre = require('../models/Theatre');

exports.getTheatres = async (req, res, next) => {
  try {
    const theatres = await Theatre.find();
    res.json({ success: true, data: theatres });
  } catch (err) {
    next(err);
  }
};

exports.getTheatreById = async (req, res, next) => {
  try {
    const theatre = await Theatre.findById(req.params.id);
    if (!theatre) return res.status(404).json({ success: false, message: 'Theatre not found' });
    res.json({ success: true, data: theatre });
  } catch (err) {
    next(err);
  }
};

exports.createTheatre = async (req, res, next) => {
  try {
    const theatre = await Theatre.create(req.body);
    res.status(201).json({ success: true, message: 'Theatre created', data: theatre });
  } catch (err) {
    next(err);
  }
};

exports.updateTheatre = async (req, res, next) => {
  try {
    const theatre = await Theatre.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!theatre) return res.status(404).json({ success: false, message: 'Theatre not found' });
    res.json({ success: true, message: 'Theatre updated', data: theatre });
  } catch (err) {
    next(err);
  }
};

exports.deleteTheatre = async (req, res, next) => {
  try {
    const theatre = await Theatre.findByIdAndDelete(req.params.id);
    if (!theatre) return res.status(404).json({ success: false, message: 'Theatre not found' });
    res.json({ success: true, message: 'Theatre deleted' });
  } catch (err) {
    next(err);
  }
};
