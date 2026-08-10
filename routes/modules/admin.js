// 載入 express 並建構應用程式伺服器
const express = require('express');
const router = express.Router();
//新增，載入 controller
const adminHomeController = require('../../controllers/admin-home-controller')

//後台首頁
router.get('/', adminHomeController.getAdminHome);

// 匯出路由器
module.exports = router;