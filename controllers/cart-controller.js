// const Product = require('../models/product')
const cartController = {
  addCart: async (req, res) => {
    if (!req.session.cart) {
      req.session.cart = []
    }
    req.session.cart.push({
      productId: req.body.productId
    })
    console.log(req.session.cart)
    res.redirect('/products')

  }
};

module.exports = cartController