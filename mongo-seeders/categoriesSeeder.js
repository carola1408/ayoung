// 載入 mongoose
const db = require('../config/mongoose');
// 載入 categories model
const Category = require('../models/category');
// 載入 categories.json 這支檔案
const categoriesList = require('./categories.json').results;

// 連線成功
db.once('open', async () => {
  // 一次新增多筆
  try {
    // 清空舊資料
    await Category.deleteMany();
    // 匯入新資料
    await Category.insertMany(categoriesList);
    console.log('done');
    process.exit(); //結束程式
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
})