// 載入 express 並建構應用程式伺服器
const express = require('express');
const router = express.Router();
//新增，載入 controller
const homeController = require('../controllers/home-controller');
const productController = require('../controllers/products-controller');
const cartController = require('../controllers/cart-controller');
const { generalErrorHandler } = require('../middleware/error-handler')

//新增這行，載入 admin.js
const admin = require('./modules/admin');
// 引入 users route
const users = require('./modules/users');
// 引入 middleware
const { authenticator } = require('../middleware/auth');

// 準備引入路由模組


// 購物車頁面
router.get('/cart', cartController.getCart);
// 新增商品到購物車
router.post('/cart', cartController.postCart);
// 修改數量到購物車
router.patch('/cart/:id', cartController.patchCart);
// 刪除購物車數量
router.delete('/cart/:id', cartController.deleteCart);
// 商品資訊
router.get('/products/:id', productController.getProduct);

// 商品列表頁
router.get('/products', productController.getProducts);
// 後台
router.use('/admin', admin);
// 會員
router.use('/users', users);

//前台首頁
router.get('/', homeController.getHome);

router.use('/', generalErrorHandler)

// 匯出路由器
module.exports = router;