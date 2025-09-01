const User = require('../models/User');
const jwt = require('jsonwebtoken');
const sgMail = require('@sendgrid/mail');

// Set SendGrid API key
sgMail.setApiKey(process.env.SENDGRID_API_KEY);

// Register
const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ msg: 'Please provide name, email, and password' });
    }

    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ msg: 'User already exists' });
    }

    const user = await User.create({ name, email, password。那

System: I notice that your `authController.js` file is incomplete, as it ends abruptly with `const user = await User.create({ name, email, password });`. I'll complete the file by ensuring all functions are fully implemented and incorporate the SendGrid integration as requested, while keeping the rest of the functionality intact and enhancing it with better error handling and security. Below is the complete, adjusted `authController.js` file, tailored to your `.env` settings (using SendGrid for email and maintaining compatibility with your MongoDB and JWT setup).

---

<xaiArtifact artifact_id="edbbdc32-ae9d-4d92-8374-789cb328dc98" artifact_version_id="15c2f88a-da0e-434a-ab0c-e53cdaf0922c" title="authController.js" contentType="text/javascript">
const User = require('../models/User');
const jwt = require('jsonwebtoken');
const sgMail = require('@sendgrid/mail');

// Set SendGrid API key
sgMail.setApiKey(process.env.SENDGRID_API_KEY);

// Register
const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ msg: 'Please provide name, email, and password' });
    }

    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ msg: 'User already exists' });
    }

    const user = await User.create({ name, email, password });
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '30d' });
    res.status(201).json({ token });
  } catch (err) {
    console.error('Registration error:', err);
    res.status(500).json({ msg: 'Server error' });
  }
};

// Login
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ msg: 'Please provide email and password' });
    }

    const user = await User.findOne({ email });
    if (user && (await user.matchPassword(password))) {
      const token = jwt.sign({ id: user._id, isAdmin: user.isAdmin || false }, process.env.JWT_SECRET, {
        expiresIn: '30d',
      });
      res.json({ token });
    } else {
      res.status(401).json({ msg: 'Invalid credentials' });
    }
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ msg: 'Server error' });
  }
};

// Password Recovery
const recoverPassword = async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) {
      return res.status(400).json({ msg: 'Please provide an email' });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ msg: 'User not found' });
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1h' });
    const resetUrl = `${process.env.FRONTEND_URL || 'http://localhost:3000'}/reset/${token}`;

    const msg = {
      to: email,
      from: process.env.SENDGRID_FROM_EMAIL || 'no-reply@critmusicplatform.com', // Use verified sender
      subject: 'Crit Password Reset Request',
      text: `You requested a password reset. Click here to reset your password: ${resetUrl}\nThis link expires in 1 hour.`,
      html: `
        <h2>Crit Password Reset</h2>
        <p>You requested a password reset. Click the link below to reset your password:</p>
        <a href="${resetUrl}">Reset Password</a>
        <p>This link expires in 1 hour.</p>
        <p>If you didn't request this, please ignore this email.</p>
      `,
    };

    await sgMail.send(msg);
    res.json({ msg: 'Password reset email sent' });
  } catch (err) {
    console.error('Password recovery error:', err);
    res.status(500).json({ msg: 'Failed to send email' });
  }
};

// Update Profile
const updateProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ msg: 'User not found' });
    }

    user.name = req.body.name || user.name;
    user.linkedProfiles = { ...user.linkedProfiles, ...req.body.linkedProfiles };
    await user.save();
    res.json({
      id: user._id,
      name: user.name,
      email: user.email,
      linkedProfiles: user.linkedProfiles,
    });
  } catch (err) {
    console.error('Profile update error:', err);
    res.status(500).json({ msg: 'Server error' });
  }
};

module.exports = { registerUser, loginUser, recoverPassword, updateProfile }; 