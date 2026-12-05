const userController = {

  getLogin: async (req, res, next) => {
    try {

      res.render('login');

    } catch (err) {
      console.error(err);
      next(err);
    }
  }

};

module.exports = userController;