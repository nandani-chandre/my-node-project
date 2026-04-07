const express = require('express');
const router = express.Router();
const { products } = require('../data/store');

const getCart = (req) => req.session.cart || [];
const saveCart = (req, cart) => { req.session.cart = cart; };

router.get('/', (req, res) => {
  const cart = getCart(req);
  const enriched = cart.map(item => {
    const p = products.find(p => p.id === item.productId);
    return p ? { ...item, name: p.name, price: p.price, image: p.image, category: p.category } : null;
  }).filter(Boolean);
  res.json({ success: true, cart: enriched, count: cart.reduce((s, i) => s + i.qty, 0) });
});

router.post('/add', (req, res) => {
  const { productId, qty = 1 } = req.body;
  const product = products.find(p => p.id === parseInt(productId));
  if (!product) return res.status(404).json({ success: false, message: 'Product not found' });
  const cart = getCart(req);
  const idx = cart.findIndex(i => i.productId === parseInt(productId));
  if (idx >= 0) cart[idx].qty += qty;
  else cart.push({ productId: parseInt(productId), qty });
  saveCart(req, cart);
  res.json({ success: true, message: 'Added to cart', count: cart.reduce((s, i) => s + i.qty, 0) });
});

router.put('/update', (req, res) => {
  const { productId, qty } = req.body;
  const cart = getCart(req);
  const idx = cart.findIndex(i => i.productId === parseInt(productId));
  if (idx >= 0) {
    if (qty <= 0) cart.splice(idx, 1);
    else cart[idx].qty = qty;
  }
  saveCart(req, cart);
  res.json({ success: true, cart, count: cart.reduce((s, i) => s + i.qty, 0) });
});

router.delete('/remove/:productId', (req, res) => {
  const cart = getCart(req).filter(i => i.productId !== parseInt(req.params.productId));
  saveCart(req, cart);
  res.json({ success: true, count: cart.reduce((s, i) => s + i.qty, 0) });
});

router.delete('/clear', (req, res) => {
  saveCart(req, []);
  res.json({ success: true });
});

module.exports = router;
