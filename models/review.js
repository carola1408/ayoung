// 載入 mongoose
const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const reviewSchema = new Schema({
  productId: {
    type: Schema.Types.ObjectId,
    ref: 'Product',
    required: true
  },
  userId: {
    type: Number,
    required: true
  },
  userName: {
    type: String,
    required: true
  },
  orderId: {
    type: Number,
    required: true
  },
  verifiedPurchase: {
    type: Boolean,
    default: true
  },
  rating: {
    type: Number,
    min: 1,
    max: 5,
    required: true
  },
  comment: {
    type: String,
    required: true
  },
  spec: {
    type: String
  },
  likes: {
    type: Number,
    default: 0
  },
  reply: {
    type: String
  }
}, { timestamps: true });

module.exports = mongoose.model('Review', reviewSchema);