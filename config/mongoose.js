// 載入 mongoose
const mongoose = require('mongoose');

const cron = require('node-cron');
// 加入這段 code, 僅在非正式環境時, 使用 dotenv
if (process.env.NODE_ENV !== 'production') {
  require('dotenv').config();
}

// 設定連線到 mongoDB
async function DB() {
  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      // 連線池設定
      // 最大連線數 10。
      maxPoolSize: 10,
      // 最小保持 2 條連線。
      minPoolSize: 2
    });
    console.log('mongodb connected!');
    // 心跳檢查：每 30 分鐘 ping 一次
    cron.schedule('*/30 * * * *', async () => {
      try {
        await mongoose.connection.db.admin().ping();
        console.log('Heartbeat ping sent to MongoDB Atlas');
      } catch (err) {
        console.error('Ping failed', err);
      }
    });
  } catch (err) {
    console.error('mongodb error!', err)
  };
}

module.exports = DB;