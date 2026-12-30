// 載入 express 並建構應用程式伺服器
const express = require('express');
const router = express.Router();

const home = require('./modules/home')
const products = require('./modules/products')
const cart = require('./modules/cart');
const { generalErrorHandler } = require('../middleware/error-handler')

//新增這行，載入 admin.js
const admin = require('./modules/admin');
// 引入 users route
const users = require('./modules/users');
// 引入 middleware
const { authenticator } = require('../middleware/auth');

// 準備引入路由模組


//前台首頁
router.use('/', home);
// 商品
router.use('/products', products);
// 會員
router.use('/users', users);
// 購物車
router.use('/cart', cart);

// 後台
router.use('/admin', admin);
router.use('/', generalErrorHandler)

// 匯出路由器
module.exports = router;