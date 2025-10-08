const express = require('express');
const reportController = require('../controllers/reportController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/dashboard', authMiddleware, reportController.getDashboardSummary);
router.get('/orders/status', authMiddleware, reportController.getOrdersByStatus);

module.exports = router;
