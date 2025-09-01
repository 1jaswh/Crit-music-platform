const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  subscription: { type: String, default: 'free' },
  purchases: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Order' }],
  favorites: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Product' }],
  playlists: [{ name: String, tracks: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Product' }] }],
  linkedProfiles: {
    spotify: String,
    soundcloud: String,
    beatstars: String,
  },
});

userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

userSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model('User', userSchema);