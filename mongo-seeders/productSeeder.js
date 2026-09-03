// 載入 mongoose
const db = require('../config/mongoose');
// 載入 product model
const Product = require('../models/product');
// 載入 products.json 這支檔案
const productList = require('../mongo-seeders/product.json').results;
// 連線成功
db.once('open', async () => {
  // 一次新增多筆
  try {
    // 清空舊資料
    await Product.deleteMany();
    // 匯入新資料
    await Product.insertMany(productList);
    console.log('done');
    process.exit();//結束程式
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
})