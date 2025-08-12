module.exports = {
  ensureAuth: (req, res, next) => {
    if (req.session.userId) return next();
    res.redirect('/login');
  },
  ensureGuest: (req, res, next) => {
    if (!req.session.userId) return next();
    res.redirect('/dashboard/schedule');
  }
};
