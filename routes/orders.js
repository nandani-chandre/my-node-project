const express = require('express');
const router = express.Router();
const { orders, products } = require('../data/store');

const requireLogin = (req, res, next) => {
  if (!req.session.userId) return res.status(401).json({ success: false, message: 'Login required', redirect: '/login' });
  next();
};

router.post('/place', requireLogin, (req, res) => {
  const { address, paymentMethod } = req.body;
  const cart = req.session.cart || [];
  if (!cart.length) return res.status(400).json({ success: false, message: 'Cart is empty' });
  if (!address || !paymentMethod) return res.status(400).json({ success: false, message: 'Address and payment required' });

  const items = cart.map(item => {
    const p = products.find(p => p.id === item.productId);
    return p ? { productId: p.id, name: p.name, price: p.price, qty: item.qty, total: p.price * item.qty } : null;
  }).filter(Boolean);

  const total = items.reduce((s, i) => s + i.total, 0);
  const order = {
    id: 'EZ' + Date.now(),
    userId: req.session.userId,
    userName: req.session.userName,
    items,
    total,
    address,
    paymentMethod,
    status: 'Confirmed',
    createdAt: new Date()
  };
  orders.push(order);
  req.session.cart = [];
  res.json({ success: true, message: 'Order placed!', orderId: order.id, order });
});

router.get('/my', requireLogin, (req, res) => {
  const myOrders = orders.filter(o => o.userId === req.session.userId).reverse();
  res.json({ success: true, orders: myOrders });
});

module.exports = router;
