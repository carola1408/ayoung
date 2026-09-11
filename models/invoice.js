// 載入 mongoose
const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const invoiceSchema = new Schema({
  invoiceNumber: String,
  companyName: String,
  orderId: {
    type: Number,
    required: true
  },
  userId: {
    type: Number,
    required: true
  },
  issueDate: { type: Date, required: true },
  randomCode: { type: String, required: true },
  amount: { type: Number, required: true },
  status: { type: String, enum: ['issued', 'cancelled', 'refunded'], default: 'issued' },
  notificationLog: {
    type: [
      {
        sentAt: Date,
        channel: String,   // email / sms
        success: Boolean
      }
    ],
    default: []
  },
  rawApiResponse: { type: Schema.Types.Mixed }, // 可存完整 JSON
}, { timestamps: true });

module.exports = mongoose.model('Invoice', invoiceSchema);