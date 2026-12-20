const mongoose = require('mongoose');

const boardSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    mcu: { type: String, required: true, trim: true },
    architecture: { type: String, required: true, trim: true },
    description: { type: String, default: '' },
    status: {
      type: String,
      enum: ['available', 'reserved', 'maintenance'],
      default: 'available',
    },
    specs: {
      clockSpeed: { type: String, default: '' },
      flash: { type: String, default: '' },
      ram: { type: String, default: '' },
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Board', boardSchema);
