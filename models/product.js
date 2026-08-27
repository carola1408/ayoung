// 載入 mongoose
const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const productSchema = new Schema({
  sku: { type: String, required: true },
  name: { type: String, required: true },
  brand: { type: String, default: "富邦悍將" },
  price: { type: Number, required: true },
  description: { type: String, default: "" },
  categories: [Number],
  isPopular: { type: Boolean, default: false },
  isFeatured: { type: Boolean, default: false },
  isNewProduct: { type: Boolean, default: false },
  tags: { type: [String], default: [] },
  inStock: { type: Boolean, default: false },
  stock: { type: Number, required: true },
  imageUrl: { type: [String], default: [] },
  options: {
    color: { type: [String], default: [] },
    style: { type: [String], default: [] },
    size: { type: [String], default: [] }
  },
  shippingOptions: {
    type: [String],
    enum: ['7-11取貨', '全家取貨', '黑貓宅急便'],
    default: []
  },
  paymentOptions: {
    type: [String],
    enum: ['貨到付款', '超商取貨付款', '信用卡'],
    default: []
  },
  createdAt: {
    type: Date,
    default: Date.now
  }

});
module.exports = mongoose.model('Product', productSchema);