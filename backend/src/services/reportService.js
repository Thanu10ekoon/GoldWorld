const { pool } = require('../config/db');

async function getDashboardSummary(userId) {
  const [[orderCounts]] = await pool.query(
    `SELECT 
        COUNT(*) AS totalOrders,
        SUM(CASE WHEN status = 'pending' THEN 1 ELSE 0 END) AS pendingOrders,
        SUM(total_price) AS totalRevenue
       FROM orders
      WHERE user_id = ?`,
    [userId]
  );

  const [[topProduct]] = await pool.query(
    `SELECT p.name AS productName, SUM(o.quantity) AS totalQuantity
       FROM orders o
       JOIN products p ON p.id = o.product_id
      WHERE o.user_id = ?
      GROUP BY p.name
      ORDER BY totalQuantity DESC
      LIMIT 1`,
    [userId]
  );

  return {
    totalOrders: orderCounts.totalOrders || 0,
    pendingOrders: orderCounts.pendingOrders || 0,
    totalRevenue: Number(orderCounts.totalRevenue || 0),
    topProduct: topProduct ? topProduct.productName : null
  };
}

async function getOrdersByStatus(userId) {
  const [rows] = await pool.query(
    `SELECT status, COUNT(*) AS count
       FROM orders
      WHERE user_id = ?
      GROUP BY status`,
    [userId]
  );
  return rows;
}

module.exports = {
  getDashboardSummary,
  getOrdersByStatus
};
