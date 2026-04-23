const express = require('express');
const router = express.Router();
const { getProgress, updateModuleProgress, updateQuizScore, certifyUser } = require('../controllers/progressController');
const { protect } = require('../middleware/authMiddleware');

router.route('/').get(protect, getProgress);
router.route('/module').post(protect, updateModuleProgress);
router.route('/quiz').post(protect, updateQuizScore);
router.route('/certify').post(protect, certifyUser);

module.exports = router;
