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
      const rememberedEmail = req.cookies?.rememberedEmail || '';
      res.render('login', {
        email: rememberedEmail,
        rememberMe: Boolean(rememberedEmail),
        error: null
      }
      );
    } catch (err) {
      console.error(err);
      next(err);
    }
  },
  // 登入表單送出
  postLogin: (req, res, next) => {
    // 取得登入表單資料
    const { email, password, rememberMe } = req.body;
    // 判斷是否勾選記住帳號
    const isRemembered = rememberMe === 'on';

    // 必填欄位驗證
    if (!email || !password) {
      // 修正 1：'login' 後面改成逗號
      return res.render('login', {
        error: '請輸入帳號與密碼',
        email: isRemembered ? email : '',
        rememberMe: isRemembered
      });
    }

    // Passport 登入驗證
    passport.authenticate('local', (err, user, info) => {
      // 系統錯誤
      if (err) {
        return next(err);
      }
      // 帳號或密碼錯誤
      if (!user) {
        return res.render('login', {
          error: info?.message || '帳號或密碼輸入錯誤！',
          email: isRemembered ? email : '',
          rememberMe: isRemembered
        });
      }
      // 登入前先備份購物車
      const cart = req.session.cart ? structuredClone(req.session.cart) : []
      // 驗證成功，建立登入 Session
      req.logIn(user, (err) => {
        if (err) {
          return next(err);
        }
        // 登入成功後還原購物車
        req.session.cart = cart;
        // 記住帳號
        if (isRemembered) {
          res.cookie('rememberedEmail', email, {
            maxAge: 30 * 24 * 60 * 60 * 1000,
            httpOnly: true,
            sameSite: 'lax',
            secure: process.env.NODE_ENV === 'production'
          });
        } else {
          // 取消記住帳號，清除 Cookie
          res.clearCookie('rememberedEmail', {
            httpOnly: true,
            sameSite: 'lax',
            secure: process.env.NODE_ENV === 'production'
          });
        }
        // 確保 Session 儲存成功後再跳轉
        req.session.save((err) => {
          if (err) {
            return next(err)
          }
          return res.redirect('/');
        });
      });
    })(req, res, next); // 執行 middleware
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
      const formData = { email, name, phone };
      // 必填驗證
      if (!email || !name || !phone || !password || !confirmPassword) {
        return res.render('register', {
          error: '所有欄位皆為必填',
          formData
        });
      }
      // Email 格式驗證
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!emailRegex.test(email)) {
        return res.render('register', {
          error: 'Email 格式不正確',
          formData
        })
      }
      // 確認密碼一致
      if (password !== confirmPassword) {
        return res.render('register', {
          error: '兩次密碼輸入不一致',
          formData
        })
      };
      // 密碼格式驗證（至少 8 碼英、數混合，英文不限大小寫）
      const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;
      if (!passwordRegex.test(password)) {
        return res.render('register', {
          error: '密碼須為至少 8 碼的英文與數字混合，英文大小寫皆可',
          formData
        });

      }
      // 檢查使用者是否已經註冊
      const user = await User.findOne({
        where: { email }
      });

      if (user) {
        console.log('User 已經存在');
        return res.render('register', {
          error: '此 Email 已註冊',
          formData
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