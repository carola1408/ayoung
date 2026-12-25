// 載入 mongoose
const mongoose = require('mongoose');

const cron = require('node-cron');
// 加入這段 code, 僅在非正式環境時, 使用 dotenv
if (process.env.NODE_ENV !== 'production') {
  require('dotenv').config();
}


// 設定連線到 mongoDB

// 取得資料庫連線狀態
const db = mongoose.connection;
let heartbeatTask = null;
db.on('error', err => {
  console.error('mongodb connection error:', err);
});
// 連線成功
db.once('open', () => {
  console.log('mongodb connected');
  // 避免重複註冊 cron job
  if (!heartbeatTask) {
    heartbeatTask = cron.schedule('*/30 * * * *', async () => {
      try {
        await mongoose.connection.db.admin().ping();
        console.log('Heartbeat ping sent to MongoDB Atlas');
      } catch (err) {
        console.error('Ping failed', err);
      }
    });
  }
});
async function connectMongo() {
  if (!process.env.MONGODB_URI) {
    throw new Error('缺少環境變數 MONGODB_URI，請檢查設定');
  }
  // 1 = connected, 2 = connecting
  if (mongoose.connection.readyState === 1 || mongoose.connection.readyState === 2) {
    return db;
  }
  await mongoose.connect(process.env.MONGODB_URI, {
    maxPoolSize: 10,
    minPoolSize: 2,
    serverSelectionTimeoutMS: 5000,
    socketTimeoutMS: 45000,
  });
  return db;
}

async function closeMongo() {
  if (heartbeatTask) {
    heartbeatTask.stop();
    heartbeatTask = null;
  }
  if (mongoose.connection.readyState !== 0) {
    await mongoose.connection.close();
  }
}

// 保留原本的 db 匯出，並掛上輔助方法，避免改壞其他檔案的 require('./config/mongoose')
db.connectMongo = connectMongo;
db.closeMongo = closeMongo;
module.exports = db;