const Notification = require('../models/Notification');

exports.viewNotifications = (req, res) => {
  res.render('dashboard/notifications', {
    session: req.session,
    notifications: req.user.notifications || []
});
};

exports.markAsRead = async (req, res) => {
  await Notification.updateMany({ dispenserSerial: req.session.dispenserSerial }, { $set: { read: true } });
  res.redirect('/notifications');
};
