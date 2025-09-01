const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
const Order = require('../models/Order');
const License = require('../models/License');
const User = require('../models/User');
const nodemailer = require('nodemailer');

// Create order
const createOrder = async (req, res) => {
  const { products, currency, paymentMethod } = req.body;
  const totalAmount = products.reduce((acc, item) => acc + item.product.price * item.quantity, 0);

  const order = await Order.create({
    user: req.user.id,
    products,
    totalAmount,
    currency,
    paymentMethod,
  });

  // Stripe payment
  if (paymentMethod === 'stripe') {
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: products.map(item => ({
        price_data: { currency, unit_amount: item.product.price * 100, product_data: { name: item.product.name } },
        quantity: item.quantity,
      })),
      mode: 'payment',
      success_url: 'http://localhost:3000/success',
      cancel_url: 'http://localhost:3000/cancel',
    });
    order.paymentStatus = 'paid'; // Simulate for now
    await order.save();
    res.json({ id: session.id });
  } else {
    // PayPal placeholder
    res.json(order);
  }
};

// Confirm payment and generate license
const confirmPayment = async (req, res) => {
  const order = await Order.findById(req.params.id);
  if (order.paymentStatus === 'paid') {
    const license = await License.create({ order: order._id, type: 'Standard', terms: 'License terms here' });
    order.license = license._id;
    await order.save();

    const user = await User.findById(order.user);
    user.purchases.push(order._id);
    await user.save();

    // Send email
    const transporter = nodemailer.createTransport({ /* same as above */ });
    await transporter.sendMail({
      to: user.email,
      subject: 'Purchase Confirmation',
      text: `Download your product: [link]. License: ${license.terms}`,
    });

    res.json({ msg: 'Payment confirmed, license generated' });
  } else {
    res.status(400).json({ msg: 'Payment not completed' });
  }
};

module.exports = { createOrder, confirmPayment };