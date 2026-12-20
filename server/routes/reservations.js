const express = require('express');
const Board = require('../models/Board');
const Reservation = require('../models/Reservation');
const { authenticate, authorize } = require('../middleware/auth');

const router = express.Router();

// Customer: list own reservations; Admin: list all reservations
router.get('/', authenticate, async (req, res, next) => {
  try {
    const filter = req.user.role === 'admin' ? {} : { user: req.user.id };
    const reservations = await Reservation.find(filter)
      .populate('board', 'name mcu architecture status')
      .populate('user', 'name email')
      .sort({ createdAt: -1 });

    return res.status(200).json({ status: 'ok', data: reservations });
  } catch (err) {
    return next(err);
  }
});

// Customer: reserve an available board
router.post('/', authenticate, async (req, res, next) => {
  try {
    const { boardId, workspaceName, durationHours = 2 } = req.body;
    if (!boardId || !workspaceName) {
      return res.status(400).json({ status: 'error', message: 'boardId and workspaceName are required' });
    }

    const board = await Board.findById(boardId);
    if (!board) {
      return res.status(404).json({ status: 'error', message: 'Board not found' });
    }
    if (board.status !== 'available') {
      return res.status(409).json({ status: 'error', message: 'Board is not available' });
    }

    const endTime = new Date(Date.now() + Number(durationHours) * 60 * 60 * 1000);
    const reservation = await Reservation.create({
      user: req.user.id,
      board: board._id,
      workspaceName,
      endTime,
    });

    board.status = 'reserved';
    await board.save();

    return res.status(201).json({ status: 'ok', data: reservation });
  } catch (err) {
    return next(err);
  }
});

// Customer (owner) or Admin: cancel a reservation
router.patch('/:id/cancel', authenticate, async (req, res, next) => {
  try {
    const reservation = await Reservation.findById(req.params.id);
    if (!reservation) {
      return res.status(404).json({ status: 'error', message: 'Reservation not found' });
    }

    if (req.user.role !== 'admin' && reservation.user.toString() !== req.user.id) {
      return res.status(403).json({ status: 'error', message: 'Forbidden' });
    }

    reservation.status = 'cancelled';
    await reservation.save();

    await Board.findByIdAndUpdate(reservation.board, { status: 'available' });

    return res.status(200).json({ status: 'ok', data: reservation });
  } catch (err) {
    return next(err);
  }
});

// Admin: view all reservations summary
router.get('/all', authenticate, authorize('admin'), async (req, res, next) => {
  try {
    const reservations = await Reservation.find()
      .populate('board', 'name mcu')
      .populate('user', 'name email')
      .sort({ createdAt: -1 });
    return res.status(200).json({ status: 'ok', data: reservations });
  } catch (err) {
    return next(err);
  }
});

module.exports = router;
