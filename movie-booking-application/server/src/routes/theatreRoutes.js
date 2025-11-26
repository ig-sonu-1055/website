const express = require('express');
const router = express.Router();
const { getTheatres, getTheatreById, createTheatre, updateTheatre, deleteTheatre } = require('../controllers/theatreController');
const authMiddleware = require('../middleware/authMiddleware');
const adminMiddleware = require('../middleware/adminMiddleware');

router.get('/', getTheatres);
router.get('/:id', getTheatreById);
router.post('/', authMiddleware, adminMiddleware, createTheatre);
router.put('/:id', authMiddleware, adminMiddleware, updateTheatre);
router.delete('/:id', authMiddleware, adminMiddleware, deleteTheatre);

module.exports = router;
