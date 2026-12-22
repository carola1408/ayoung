// 匯出一個function
const authenticator = (req, res, next) => {
  // 判斷使用者是否已登入
  if (req.isAuthenticated()) {
    return next();
  }
  // 尚未登入，導向登入頁
  return res.redirect('/users/login');
};

module.exports = {
  authenticator
}