const { validationResult } = require('express-validator');
const orderService = require('../services/orderService');

async function getProducts(req, res) {
  try {
    const products = await orderService.listProducts();
    res.json({ products });
  } catch (error) {
    res.status(500).json({ message: 'Unable to load products', error: error.message });
  }
}

async function createOrder(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { productId, quantity } = req.body;

  try {
    const order = await orderService.createOrder({
      userId: req.user.userId,
      productId,
      quantity
    });
    res.status(201).json({ order });
  } catch (error) {
    res.status(500).json({ message: 'Unable to place order', error: error.message });
  }
}

async function getPendingOrders(req, res) {
  try {
    const orders = await orderService.listPendingOrders(req.user.userId);
    res.json({ orders });
  } catch (error) {
    res.status(500).json({ message: 'Unable to load pending orders', error: error.message });
  }
}

async function getOrders(req, res) {
  try {
    const orders = await orderService.listAllOrders(req.user.userId);
    res.json({ orders });
  } catch (error) {
    res.status(500).json({ message: 'Unable to load orders', error: error.message });
  }
}

module.exports = {
  getProducts,
  createOrder,
  getPendingOrders,
  getOrders
};
