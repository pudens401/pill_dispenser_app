const mongoose = require('mongoose');

const notificationSchema = new mongoose.Schema({
  dispenserSerial: { type: String, required: true },
  time: { type: String, required: true },
  status: { type: String, enum: ['missed', 'taken'], required: true },
  read: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Notification', notificationSchema);
