const router = require('express').Router();
const { getLogin, getSignup, postSignup, postLogin, logout } = require('../controllers/authController');
const { ensureGuest } = require('../middleware/authMiddleware');

router.get('/login', ensureGuest, getLogin);
router.post('/login', postLogin);
router.get('/signup', (req, res) => {
  res.render('auth/signup', { session: req.session });
});
router.post('/signup', postSignup);
router.get('/logout', logout);

module.exports = router;
