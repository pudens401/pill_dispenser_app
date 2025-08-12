const User = require('../models/User');

exports.getLogin = (req, res) => {
  res.render('auth/login', { session: req.session });
};
exports.getSignup = (req, res) => res.render('auth/signup');

exports.postSignup = async (req, res) => {
  const { fullName, email, password, dispenserSerial, role } = req.body;
  await User.create({ fullName, email, password, dispenserSerial, role: role || 'user' });
  res.redirect('/login');
};

exports.postLogin = async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user || !(await user.comparePassword(password)))
    return res.send('Invalid credentials');
  req.session.userId = user._id;
  req.session.role = user.role;
  req.session.dispenserSerial = user.dispenserSerial;
  res.redirect('/dashboard/schedule');
};

exports.logout = (req, res) => {
  req.session.destroy(() => res.redirect('/login'));
};
