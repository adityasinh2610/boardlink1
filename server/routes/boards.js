const express = require('express');
const Board = require('../models/Board');
const { authenticate, authorize } = require('../middleware/auth');

const router = express.Router();

// Public: list all boards (with optional ?status= or ?search= filter)
router.get('/', async (req, res, next) => {
  try {
    const { status, search } = req.query;
    const filter = {};
    if (status) filter.status = status;
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { mcu: { $regex: search, $options: 'i' } },
        { architecture: { $regex: search, $options: 'i' } },
      ];
    }

    const boards = await Board.find(filter).sort({ createdAt: -1 });
    return res.status(200).json({ status: 'ok', data: boards });
  } catch (err) {
    return next(err);
  }
});

// Admin: create a new board
router.post('/', authenticate, authorize('admin'), async (req, res, next) => {
  try {
    const { name, mcu, architecture, description, specs } = req.body;
    if (!name || !mcu || !architecture) {
      return res.status(400).json({ status: 'error', message: 'Name, MCU, and architecture are required' });
    }

    const board = await Board.create({ name, mcu, architecture, description, specs });
    return res.status(201).json({ status: 'ok', data: board });
  } catch (err) {
    return next(err);
  }
});

// Admin: update board status or details
router.patch('/:id', authenticate, authorize('admin'), async (req, res, next) => {
  try {
    const board = await Board.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!board) {
      return res.status(404).json({ status: 'error', message: 'Board not found' });
    }
    return res.status(200).json({ status: 'ok', data: board });
  } catch (err) {
    return next(err);
  }
});

// Admin: delete a board
router.delete('/:id', authenticate, authorize('admin'), async (req, res, next) => {
  try {
    const board = await Board.findByIdAndDelete(req.params.id);
    if (!board) {
      return res.status(404).json({ status: 'error', message: 'Board not found' });
    }
    return res.status(200).json({ status: 'ok', message: 'Board deleted' });
  } catch (err) {
    return next(err);
  }
});

module.exports = router;
