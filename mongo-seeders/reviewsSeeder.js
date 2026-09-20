// 載入 mongoose
const db = require('../config/mongoose');
// 載入 product model
const Review = require('../models/review');
// 載入 reviews.json 這支檔案
const reviewList = require('./reviews.json').results;
// 連線成功
db.once('open', async () => {
  // 一次新增多筆
  try {
    // 清空舊資料
    await Review.deleteMany();
    // 匯入新資料
    await Review.insertMany(reviewList);
    console.log('done');
    process.exit();//結束程式
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
});