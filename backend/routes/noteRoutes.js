//mapowanie endpointów notatek na kontroler, walidacja notatek
const express = require('express');
const { body } = require('express-validator');
const {
  getNotes,
  getNoteById,
  createNote,
  updateNote,
  deleteNote,
} = require('../controllers/noteController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

const noteValidation = [
  body('title').trim().isLength({ min: 1, max: 100 }).withMessage('Title must be 1–100 characters'),
  body('content').trim().isLength({ min: 1, max: 2000 }).withMessage('Content must be 1–2000 characters'),
];

router.use(protect);//wszystkie trasy za tokenem

router.get('/', getNotes);
router.get('/:id', getNoteById);
router.post('/', noteValidation, createNote);
router.put('/:id', noteValidation, updateNote);
router.delete('/:id', deleteNote);

module.exports = router;
