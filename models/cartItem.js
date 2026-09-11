// 載入 mongoose
const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const cartItemSchema = new Schema({
  product_id: {
    type: Schema.Types.ObjectId,
    ref: 'Product',
    required: true
  },
  name: {
    type: String,
    required: true
  },
  image: {
    type: String,
    required: true
  },
  price: {
    type: Number,
    required: true
  },
  quantity: {
    type: Number,
    required: true
  },
  options: {
    type: Object,
    default: {}
  }
}, { _id: false });

// 幫 CartItem 自動算出「小計金額
cartItemSchema.virtual('subtotal').get(function () {
  return this.price * this.quantity;
});
module.exports = cartItemSchema;