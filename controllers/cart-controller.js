const Product = require('../models/product')
const cartController = {
  // 購物車頁面
  getCart: async (req, res, next) => {
    try {
      // 從 Session 取得 購物車資料
      const cart = req.session.cart || []
      // 收集商品資料。
      const cartProducts = [];
      // 收集商品金額總和
      let totalAmount = 0;
      // 把購物車中的每一筆商品拿出來處理
      for (const item of cart) {
        // 到 Product 資料庫查詢商品
        const product = await Product
          .findById(item.productId)
          .lean();

        //  如果查得到
        if (product) {
          // 先算每筆商品的小計：
          const subtotal = product.price * item.quantity;
          // 加總：
          totalAmount += subtotal;
          // 加入 cartProducts 陣列
          cartProducts.push({
            ...product,
            subtotal,


          });
        }
      }
      // 傳給 View
      res.render('cart', {
        cartProducts,
        totalAmount

      });
    } catch (err) {
      console.error(err);
      next(err);
    }
  },
  // 新增商品到購物車
  postCart: async (req, res, next) => {
    try {
      //  建立 Session Cart
      if (!req.session.cart) {
        req.session.cart = [];
      };
      // 新增商品到購物車
      req.session.cart.push({
        productId: req.body.productId,
        quantity: 1
      });
      console.log(req.session.cart);
      res.redirect('/cart');
    } catch (err) {
      console.error(err);
      next(err);
    }
  }
}
module.exports = cartController