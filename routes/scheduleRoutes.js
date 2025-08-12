const router = require('express').Router();
const { viewSchedule, updateSchedule } = require('../controllers/scheduleController');
const { ensureAuth } = require('../middleware/authMiddleware');
const User = require('../models/User');


router.get('/profile', ensureAuth, async (req, res) => {
  const user = await User.findById(req.session.userId);
  res.render('dashboard/profile', { user });
});


router.get('/schedule', ensureAuth, viewSchedule);
router.post('/schedule', ensureAuth, updateSchedule);

module.exports = router;
