const mongoose = require('mongoose');

const cookieSchema = new mongoose.Schema({
  fileName: String,
  userEmail: String,
  generatedAt: { type: Date, default: Date.now },
  cookieData: [{
    domain: String,
    expirationDate: Number,
    hostOnly: Boolean,
    httpOnly: Boolean,
    name: String,
    path: String,
    secure: Boolean,
    session: Boolean,
    value: String
  }],
  fileSize: Number,
  downloadCount: { type: Number, default: 0 },
  isDeleted: { type: Boolean, default: false }
});

const Cookie = mongoose.model('Cookie', cookieSchema);
module.exports = Cookie;