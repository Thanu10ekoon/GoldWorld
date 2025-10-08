const express = require('express');
const { body } = require('express-validator');
const orderController = require('../controllers/orderController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/products', authMiddleware, orderController.getProducts);

router.post(
  '/orders',
  authMiddleware,
  [
    body('productId').isInt({ min: 1 }).withMessage('Product is required'),
    body('quantity').isInt({ min: 1 }).withMessage('Quantity must be at least 1')
  ],
  orderController.createOrder
);

router.get('/orders/pending', authMiddleware, orderController.getPendingOrders);
router.get('/orders', authMiddleware, orderController.getOrders);

module.exports = router;
