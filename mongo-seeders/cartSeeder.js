// 載入 mongoose
const db = require('../config/mongoose');
// 載入 cart model
const Cart = require('../models/cart');
// 載入 Cart.json 這支檔案
const cartList = require('./cart.json').results;
//  連線成功
db.once('open', async () => {
  // 一次新增多筆
  try {
    // 清空舊資料
    await Cart.deleteMany();
    // 匯入新資料
    await Cart.insertMany(cartList);
    console.log('done');
    //結束程式
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
})