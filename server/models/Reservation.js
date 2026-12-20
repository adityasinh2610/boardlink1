const mongoose = require('mongoose');

const reservationSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    board: { type: mongoose.Schema.Types.ObjectId, ref: 'Board', required: true },
    workspaceName: { type: String, required: true, trim: true },
    status: {
      type: String,
      enum: ['active', 'completed', 'cancelled'],
      default: 'active',
    },
    startTime: { type: Date, default: Date.now },
    endTime: { type: Date, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Reservation', reservationSchema);
