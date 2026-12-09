const Product = require('../mongo-models/product');
const homeController = {
  getHome: async (req, res) => {
    try {
      // 新品上市
      const newProducts = await Product.find({ isNewProduct: true })
        .sort({ createdAt: -1 })// 最新的在前
        .limit(4)
        .lean();
      // 人氣商品
      const popularProducts = await Product.find({ isPopular: true })
        .limit(4)
        .lean();
      // 精選推薦
      const featuredProducts = await Product.find({ isFeatured: true })
        .limit(4)
        .lean();

      // 傳到前端
      return res.render('home', {
        newProducts,
        popularProducts,
        featuredProducts,
        isHomePage: true
      })
    } catch (err) {
      console.error(err);
      res.status(500).send('伺服器錯誤')
    }

  }
}

module.exports = homeController;