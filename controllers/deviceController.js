const Schedule = require('../models/Schedule');
const Notification = require('../models/Notification');

exports.getSchedule = async (req, res) => {
  const schedule = await Schedule.findOne({ dispenserSerial: req.params.serialNumber });
  res.json(schedule || { times: [] });
};

exports.postPillStatus = async (req, res) => {
  const { time, status } = req.body;
  await Notification.create({ dispenserSerial: req.params.serialNumber, time, status });
  res.json({ message: 'Logged' });
};
