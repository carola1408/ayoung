// 載入 express 並建構應用程式伺服器
const express = require('express');
const router = express.Router();
const userController =
  require('../../controllers/user-controller');
//登入
router.get(
  '/login',
  userController.getLogin
);
// 匯出路由器
module.exports = router;