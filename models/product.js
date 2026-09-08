// 載入 mongoose
const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const productSchema = new Schema({
  sku: { type: String, required: true },
  name: { type: String, required: true },
  brand: { type: String, default: "富邦悍將" },
  price: { type: Number, required: true },
  description: { type: String, default: "" },
  categories: [{ type: Schema.Types.ObjectId, ref: 'Category' }],
  discounts: [{
    type: Schema.Types.ObjectId,
    ref: 'Discount'
  }],
  reviews: [{ type: Schema.Types.ObjectId, ref: 'Review' }],
  isPopular: { type: Boolean, default: false },
  isFeatured: { type: Boolean, default: false },
  isNewProduct: { type: Boolean, default: false },
  tags: { type: [String], default: [] },
  stock: { type: Number, required: true },
  images: { type: [String], default: [] },
  options: [{
    type: { type: String },
    values: [String]
  }],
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

  deleted_at: {
    type: Date,
    default: null
  }
}, { timestamps: true });
// ✅ 在這裡加 virtual自動算出 inStock
productSchema.virtual('inStock').get(function () {
  return this.stock > 0;
});
module.exports = mongoose.model('Product', productSchema);