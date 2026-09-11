// 載入 mongoose
const db = require('../config/mongoose');
// 載入 discounts model
const Discount = require('../models/discount');
// 載入 discounts.json 這支檔案
const discountList = require('./discounts.json').results;
// 連線成功
db.once('open', async () => {
  // 一次新增多筆
  try {
    // 清空舊資料
    await Discount.deleteMany();
    // 匯入新資料
    await Discount.insertMany(discountList);
    console.log('done');
    //結束程式
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
})
