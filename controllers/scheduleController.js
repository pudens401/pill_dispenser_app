const Schedule = require('../models/Schedule');

exports.viewSchedule = (req, res) => {
  const schedule = (req.user && req.user.schedule) ? req.user.schedule : [];
  res.render('dashboard/schedule', {
    session: req.session,
    schedule
  });
};

exports.updateSchedule = async (req, res) => {
  const times = req.body.times; // This is already an array of strings
  await Schedule.findOneAndUpdate(
    { dispenserSerial: req.session.dispenserSerial },
    { dispenserSerial: req.session.dispenserSerial, times },
    { upsert: true }
  );
  res.redirect('/dashboard/schedule');
};
