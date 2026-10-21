const Product = require('../models/product')

const productController = {
  //全部商品
  getProducts: async (req, res) => {
    try {
      const products = await Product.find().lean()

      // 使用字串型態的 id
      const productWithId = products.map(product => ({
        ...product,
        id: product._id.toString()
      }))

      res.render('products', {
        products: productWithId
      })

    } catch (err) {
      console.error(err)
      res.status(500).send('商品載入失敗')
    }
  }
}

module.exports = productController;