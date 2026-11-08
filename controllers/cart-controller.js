const Product = require('../models/product')
const cartController = {
  addCart: async (req, res) => {
    //  建立 Session Cart
    if (!req.session.cart) {
      req.session.cart = [];
    }
    req.session.cart.push({
      productId: req.body.productId
    });
    console.log(req.session.cart)
    res.redirect('cart');
  },
  getCart: async (req, res) => {
    try {

      const cart = req.session.cart || [];
      const cartProducts = [];
      for (const item of cart) {
        const product = await Product
          .findById(item.productId)
          .lean()
        if (product) {
          cartProducts.push(product)
        };
      };
      res.render('cart', {
        cartProducts
      });
    } catch (err) {
      console.error(err);
      next(err);
    }

  }
};

module.exports = cartController