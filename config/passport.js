// 載入相關模組
const passport = require('passport');
const LocalStrategy = require('passport-local').Strategy;
const bcrypt = require('bcryptjs');
// 載入 User model
const db = require('../models');
const User = db.User;
module.exports = app => {
  // 初始化 Passport 模組
  app.use(passport.initialize());
  app.use(passport.session());
  // 設定本地登入策略
  passport.use(new LocalStrategy({ usernameField: 'email' }, (email, password, done) => {
    // 檢查使用者是否已經註冊
    User.findOne({ where: { email } })
      .then(user => {
        if (!user) {
          return done(null, false, { message: '帳號或密碼輸入錯誤！' })
        };
        return bcrypt.compare(password, user.password).then(isMatch => {
          if (!isMatch) {
            return done(null, false, { message: '帳號或密碼輸入錯誤！' })
          }
          return done(null, user)
        })
      })
      .catch(err => done(err, false));
  }));
  // 設定序列化與反序列化
  passport.serializeUser((user, done) => {
    done(null, user.id)
  });
  passport.deserializeUser((id, done) => {
    User.findByPk(id)
      .then((user) => {
        user = user.toJSON()
        done(null, user)
      })
      .catch(err => done(err, null))
  })
};
