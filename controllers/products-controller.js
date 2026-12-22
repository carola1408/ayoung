const Product = require('../mongo-models/product')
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
      // 麵包屑
      const breadcrumbs = [
        { icon: 'fa-solid fa-store', url: '/' }, // 商店 → 首頁
        {
          label: '全部商品',
          active: true
        }
      ]
      res.render('products', {
        products: productWithId,
        breadcrumbs,
        isProductsPage: true
      })

    } catch (err) {
      console.error(err)
      res.status(500).send('商品載入失敗')
    }
  },
  //單一商品資訊
  getProduct: async (req, res, next) => {
    try {
      // 1. 從路由參數拿到商品 id
      const product = await Product.findById(req.params.id).lean();

      // 2. 如果找不到商品 → 回傳 404
      if (!product) {
        return res.status(404).send('Product not found')
      };
      // 把 _id 轉成字串型態
      product._id = product._id.toString();
      // 麵包屑
      const breadcrumbs = [
        { icon: 'fa-solid fa-store', url: '/' }, // 商店 → 首頁
        {
          label: '全部商品',
          url: '/products'
        },
        {
          label: product.name,
          active: true
        }
      ]
      // 4. 找到商品 → render 頁面，傳入 product
      res.render('product', {
        product,
        breadcrumbs,
        isProductsPage: true
      })

    } catch (err) {
      console.error(err);
      next(err);// 交給錯誤處理 middleware
    }
  }
}

module.exports = productController;