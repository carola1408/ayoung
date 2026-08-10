// 載入 express 並建構應用程式伺服器
const express = require('express');
const router = express.Router();
//新增，載入 controller
const homeController = require('../controllers/home-controller');
//新增這行，載入 admin.js
const admin = require('./modules/admin')


router.use('/admin', admin);
//前台首頁
router.get('/', homeController.getHome);



// 匯出路由器
module.exports = router;