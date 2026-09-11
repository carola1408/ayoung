// 載入 mongoose
const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const cartItemSchema = require('./cartItem')
const cartSchema = new Schema({
  user_id: {
    type: Number,
    required: true
  },
  items: [cartItemSchema],
  deleted_at: {
    type: Date,
    default: null
  }
}, { timestamps: true },);
// 幫 整個購物車 (Cart) 自動算出「總金額」
cartSchema.virtual('totalPrice').get(function () {
  return this.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
});
// 讓 virtual 屬性在輸出 JSON / Object 時也能顯示
cartSchema.set('toJSON', { virtuals: true });
cartSchema.set('toObject', { virtuals: true });
module.exports = mongoose.model('Cart', cartSchema);