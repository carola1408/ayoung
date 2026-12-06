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

};

module.exports = userController;