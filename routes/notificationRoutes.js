const router = require('express').Router();
const { viewNotifications, markAsRead } = require('../controllers/notificationController');
const { ensureAuth } = require('../middleware/authMiddleware');

router.get('/', ensureAuth, viewNotifications);
router.post('/read', ensureAuth, markAsRead);

module.exports = router;
