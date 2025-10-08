const { pool } = require('../config/db');

async function listProducts() {
  const [rows] = await pool.query(
    'SELECT id, name, description, price, image_url FROM products ORDER BY name'
  );
  return rows;
}

async function createOrder({ userId, productId, quantity }) {
  const connection = await pool.getConnection();
  try {
    await connection.beginTransaction();

    const [products] = await connection.query('SELECT price FROM products WHERE id = ?', [productId]);
    if (products.length === 0) {
      throw new Error('Product not found');
    }
    const productPrice = products[0].price;
    const totalPrice = productPrice * quantity;

    const [result] = await connection.execute(
      'INSERT INTO orders (user_id, product_id, quantity, status, total_price) VALUES (?, ?, ?, ?, ?)',
      [userId, productId, quantity, 'pending', totalPrice]
    );

    await connection.commit();

    return findOrderById(result.insertId, connection);
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
}

async function findOrderById(orderId, connection = pool) {
  const [rows] = await connection.query(
    `SELECT o.id, o.user_id AS userId, o.product_id AS productId, o.quantity, o.status, o.total_price AS totalPrice, o.created_at AS createdAt,
            p.name AS productName, u.name AS customerName
       FROM orders o
       JOIN products p ON p.id = o.product_id
       JOIN users u ON u.id = o.user_id
      WHERE o.id = ?`,
    [orderId]
  );
  return rows[0];
}

async function listOrdersByStatus(userId, status) {
  const [rows] = await pool.query(
    `SELECT o.id, o.user_id AS userId, o.product_id AS productId, o.quantity, o.status, o.total_price AS totalPrice, o.created_at AS createdAt,
            p.name AS productName
       FROM orders o
       JOIN products p ON p.id = o.product_id
      WHERE o.user_id = ? AND o.status = ?
      ORDER BY o.created_at DESC`,
    [userId, status]
  );
  return rows;
}

async function listAllOrders(userId) {
  const [rows] = await pool.query(
    `SELECT o.id, o.user_id AS userId, o.product_id AS productId, o.quantity, o.status, o.total_price AS totalPrice, o.created_at AS createdAt,
            p.name AS productName
       FROM orders o
       JOIN products p ON p.id = o.product_id
      WHERE o.user_id = ?
      ORDER BY o.created_at DESC`,
    [userId]
  );
  return rows;
}

async function listPendingOrders(userId) {
  return listOrdersByStatus(userId, 'pending');
}

module.exports = {
  listProducts,
  createOrder,
  listPendingOrders,
  listAllOrders,
  findOrderById
};
