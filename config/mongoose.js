// 載入 mongoose
const mongoose = require('mongoose');

const cron = require('node-cron');
// 加入這段 code, 僅在非正式環境時, 使用 dotenv
if (process.env.NODE_ENV !== 'production') {
  require('dotenv').config();
}

console.log(
  'MONGODB_URI:',
  process.env.MONGODB_URI
);
// 設定連線到 mongoDB
mongoose.connect(process.env.MONGODB_URI, {
  maxPoolSize: 10,
  minPoolSize: 2
});
// 取得資料庫連線狀態
const db = mongoose.connection;
db.on('error', err => {
  console.error('mongodb connection error:', err);
});
// 連線成功
db.once('open', () => {
  console.log('mongodb connected');
  // 心跳檢查
  cron.schedule('*/30 * * * *', async () => {
    try {
      await mongoose.connection.db.admin().ping();
      console.log('Heartbeat ping sent to MongoDB Atlas')
    } catch (err) {
      console.error('Ping failed', err);
    }
  })
});

module.exports = db;