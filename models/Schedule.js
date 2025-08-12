const mongoose = require('mongoose');

const scheduleSchema = new mongoose.Schema({
  dispenserSerial: { type: String, required: true },
  times: [String]
});

module.exports = mongoose.model('Schedule', scheduleSchema);
