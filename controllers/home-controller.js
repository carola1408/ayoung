const Product = require('../models/product');
const homeController = {
  getHome: async (req, res) => {
    try {
      // 查人氣商品
      const popularProducts = await Product.find({ isPopular: true })
        .sort({ createdAt: -1 })// 最新的在前
        .limit(4)
        .lean();
      // 查精選推薦
      const featuredProducts = await Product.find({ isFeatured: true })
        .limit(4)
        .lean();

      // 傳到前端
      return res.render('home', {
        popularProducts,
        featuredProducts
      })
    } catch (err) {
      console.error(err);
      res.status(500).send('伺服器錯誤')
    }

  }
}

module.exports = homeController;