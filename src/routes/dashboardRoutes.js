const express = require('express');
const auth = require('../middleware/authMiddleware');
const authorize = require('../middleware/roleMiddleware');
const dashboardController = require('../controllers/dashboard.controller');

const router = express.Router();

router.use(auth, authorize('analyst', 'admin')); // Only analysts and admins can view dashboard

router.get('/', dashboardController.getDashboardData);

module.exports = router;
