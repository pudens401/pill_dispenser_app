const router = require('express').Router();
const { getSchedule, postPillStatus } = require('../controllers/deviceController');

router.get('/schedule/:serialNumber', getSchedule);
router.post('/pillstatus/:serialNumber', postPillStatus);

module.exports = router;
