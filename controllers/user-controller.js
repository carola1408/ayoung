//  載入 Model 設定檔們：
const db = require('../models');
const User = db.User;
console.log(User);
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
  // 註冊
  getRegister: async (req, res, next) => {
    try {
      res.render('register');
    } catch (err) {
      console.error(err);
      next(err);
    }
  },
  postRegister: async (req, res, next) => {
    try {
      // 接收註冊表單資料
      const { email, name, phone, password, confirmPassword } = req.body;
      // 判斷是否重複註冊
      User.findOne({ email }).then(user => {
        if (user) {
          console.log('User 已經存在')
          res.render('register')
        }
      })

    } catch (err) {
      console.error(err);
      next(err);
    }
  },

};

module.exports = userController;