// 載入 express 並建構應用程式伺服器
const express = require('express');
const router = express.Router();

//首頁
router.get('/', (req, res) => {
  res.send('Hello World')
});


// 匯出路由器
module.exports = router