// 載入 express 並建構應用程式伺服器
const express = require('express');
const router = express.Router();
//新增，載入 controller
const indexController = require('../controllers/index-controller')
//首頁
router.get('/index', indexController.getIndex)
router.use('/', (req, res) => {
  res.redirect('/index')
});


// 匯出路由器
module.exports = router