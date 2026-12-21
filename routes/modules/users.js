// 載入 express 並建構應用程式伺服器
const express = require('express');
const router = express.Router();
// 引用 passport
const passport = require('passport');
const userController =
  require('../../controllers/user-controller');

//登入
router.get(
  '/login',
  userController.getLogin
);
// 加入 middleware，驗證 request 登入狀態
router.post('/login', passport.authenticate('local', {
  failureRedirect: '/users/login'
}), userController.postLogin);
// 顯示註冊頁
router.get(
  '/register',
  userController.getRegister
);
// 送出註冊
router.post(
  '/register',
  userController.postRegister);

// 登出
router.post('/logout', userController.postLogout);
// 匯出路由器
module.exports = router;