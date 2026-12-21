//  載入 Model 設定檔們：
const db = require('../models');
const User = db.User;
// 引用 bcrypt
const bcrypt = require('bcryptjs');
// 引用 passport
const passport = require('passport');
const userController = {
  // 登入
  getLogin: async (req, res, next) => {
    try {
      res.render('login');
    } catch (err) {
      console.error(err);
      next(err);
    }
  },
  postLogin: async (req, res, next) => {
    try {
      req.flash('success_msg', '成功登入！')
      res.redirect('/');
    } catch (err) {
      console.error(err);
      next(err);
    }
  },
  // 註冊
  // 拿申請表
  getRegister: async (req, res, next) => {
    try {
      res.render('register');
    } catch (err) {
      console.error(err);
      next(err);
    }
  },
  // 填完申請表送出去
  postRegister: async (req, res, next) => {
    try {
      // 接收註冊表單資料
      const { email, name, phone, password, confirmPassword } = req.body;
      // 必填驗證
      if (!email || !name || !phone || !password || !confirmPassword) {
        return res.render('register', {
          error: '所有欄位皆為必填'
        });
      }
      // 確認密碼一致
      if (password !== confirmPassword) {
        return res.render('register', {
          error: '兩次密碼輸入不一致'
        })
      };
      // 檢查使用者是否已經註冊
      const user = await User.findOne({
        where: { email }
      });

      if (user) {
        console.log('User 已經存在');
        return res.render('register', {
          error: '此 Email 已註冊'
        });
      }
      // 用 bcrypt 處理密碼
      const hash = await bcrypt.hash(password, 10);
      // 建立會員
      await User.create({
        email,
        name,
        phone,
        password: hash,
        role: 'user'
      });
      res.redirect('/users/login');

    } catch (err) {
      console.error(err);
      next(err);
    }
  },
  // 登出
  postLogout: (req, res, next) => {
    req.logout((err) => {
      if (err) {
        return next(err);
      }
      return res.redirect('/');
    });
  }

};

module.exports = userController;