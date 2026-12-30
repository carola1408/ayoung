const Product = require('../mongo-models/product')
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
      // 收集商品數總和
      let totalQuantity = 0;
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
          totalQuantity += item.quantity;
          // 加入 cartProducts 陣列
          cartProducts.push({
            ...product,
            quantity: item.quantity,
            subtotal,


          });
        }
      }
      // 傳給 View
      res.render('cart', {
        cartProducts,
        totalAmount,
        totalQuantity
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
      // 避免重複加入商品
      // 從 Session 取得 購物車資料
      const cart = req.session.cart;
      // 取得商品 id
      const productId = req.body.productId;
      // 取得商品數量
      const quantity = Number(req.body.quantity) || 1;
      // 先看看購物車有沒有這個商品 
      const cartItem = cart.find(
        item => item.productId === productId
      );
      // 判斷有商品
      if (cartItem) {
        cartItem.quantity += quantity;
      } else {
        // 沒有商品
        cart.push({
          productId,
          quantity
        });
      }

      req.flash(
        'success_messages',
        '商品已加入購物車'
      )
      // 訊息
      req.flash(
        'success_messages',
        '商品已加入購物車'
      );
      res.redirect('/cart');
    } catch (err) {
      console.error(err);
      next(err);
    }
  },
  // 修改數量到購物車
  patchCart: async (req, res, next) => {
    try {
      // 取得商品 id(我要修改哪個商品)
      const productId = req.params.id;
      // 取得新的數量(要改成多少數量)
      const quantity = Number(req.body.quantity);
      // 如果 quantity 不合法直接回購物車
      if (!quantity || quantity < 1) {
        return res.redirect('/cart')
      };
      // 取得 Session Cart
      const cart = req.session.cart || [];


      // 找到那筆商品
      const cartItem = cart.find(
        item => item.productId === productId
      );
      // 修改 quantity
      if (cartItem) {
        cartItem.quantity = quantity
      };

      // 重新導向
      res.redirect('/cart')
    } catch (err) {
      console.error(err);
      next(err);
    }
  },
  // 刪除購物車數量
  deleteCart: async (req, res, next) => {
    try {
      // 取得商品 id(我要修改哪個商品)
      const productId = req.params.id;
      // 從 Session 取得 購物車資料
      const cart = req.session.cart || []
      // 把不是當前商品的資料全部留下來
      req.session.cart = cart.filter(
        item => item.productId !== productId
      );
      // 重新導向
      res.redirect('/cart')

    } catch (err) {
      console.error(err);
      next(err);
    }
  }
}
module.exports = cartController