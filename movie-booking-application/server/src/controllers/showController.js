const Show = require('../models/Show');
const Movie = require('../models/Movie');
const Theatre = require('../models/Theatre');

exports.getShows = async (req, res, next) => {
  try {
    const shows = await Show.find().populate('movieId').populate('theatreId');
    res.json({ success: true, data: shows });
  } catch (err) {
    next(err);
  }
};

exports.getShowById = async (req, res, next) => {
  try {
    const show = await Show.findById(req.params.id).populate('movieId').populate('theatreId');
    if (!show) return res.status(404).json({ success: false, message: 'Show not found' });
    res.json({ success: true, data: show });
  } catch (err) {
    next(err);
  }
};

exports.createShow = async (req, res, next) => {
  try {
    const show = await Show.create(req.body);
    res.status(201).json({ success: true, message: 'Show created', data: show });
  } catch (err) {
    next(err);
  }
};

exports.updateShow = async (req, res, next) => {
  try {
    const show = await Show.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!show) return res.status(404).json({ success: false, message: 'Show not found' });
    res.json({ success: true, message: 'Show updated', data: show });
  } catch (err) {
    next(err);
  }
};

exports.deleteShow = async (req, res, next) => {
  try {
    const show = await Show.findByIdAndDelete(req.params.id);
    if (!show) return res.status(404).json({ success: false, message: 'Show not found' });
    res.json({ success: true, message: 'Show deleted' });
  } catch (err) {
    next(err);
  }
};
