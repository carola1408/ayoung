// 載入 mongoose
const db = require('../config/mongoose');
//載入 invoice model 
const Invoice = require('../models/invoice');
// 載入invoice.json 這支檔案
const invoiceList = require('./invoices.json').results;
// 連線成功
db.once('open', async () => {
  // 一次新增多筆
  try {
    // 清空舊資料
    await Invoice.deleteMany();
    // 匯入新資料
    await Invoice.insertMany(invoiceList);
    console.log('done');
    //結束程式
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
})