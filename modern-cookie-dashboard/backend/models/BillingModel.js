const mongoose = require('mongoose');

const billingSchema = new mongoose.Schema({
  fileName: String,
  userEmail: String,
  userId: String,
  billingData: {
    type: Map,
    of: mongoose.Schema.Types.Mixed
  },
  fileSize: Number,
  downloadCount: { type: Number, default: 0 },
  generatedAt: { type: Date, default: Date.now },
  isDeleted: { type: Boolean, default: false }
});

const Billing = mongoose.model('Billing', billingSchema);
module.exports = Billing;