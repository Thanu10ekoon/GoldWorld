const reportService = require('../services/reportService');

async function getDashboardSummary(req, res) {
  try {
    const summary = await reportService.getDashboardSummary(req.user.userId);
    res.json({ summary });
  } catch (error) {
    res.status(500).json({ message: 'Unable to load dashboard summary', error: error.message });
  }
}

async function getOrdersByStatus(req, res) {
  try {
    const data = await reportService.getOrdersByStatus(req.user.userId);
    res.json({ data });
  } catch (error) {
    res.status(500).json({ message: 'Unable to load report data', error: error.message });
  }
}

module.exports = {
  getDashboardSummary,
  getOrdersByStatus
};
