// 載入 mongoose
const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const categorySchema = new Schema({
  id: {
    type: Number,
    required: true,
    unique: true
  },
  name: {
    type: String,
    required: true
  },
  parentId: {
    type: Number,
    default: null
  },
  deleted_at: {
    type: Date,
    default: null
  }
}, { timestamps: true });

module.exports = mongoose.model('Category', categorySchema);
