// 載入 mongoose
const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const discountSchema = new Schema({
  name: {
    type: String,
    required: true
  },
  description: {
    type: String,
    default: ""
  },
  type: {
    type: String,
    enum: ["fixed", "free_shipping", "gift", "payment"],
    required: true
  },
  value: {
    type: Number,
    default: 0
  },
  minAmount: {
    type: Number,
    default: 0
  },
  shippingFee: {
    type: Number,
    default: 0
  },
  active: {
    type: Boolean,
    default: true
  },
  regionLimit: {
    type: [String],
    default: []
  },
  startDate: {
    type: Date
  },
  endDate: {
    type: Date
  },
  deleted_at: {
    type: Date,
    default: null
  }
}, { timestamps: true });

module.exports = mongoose.model('Discount', discountSchema);