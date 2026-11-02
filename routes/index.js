// 載入 express 並建構應用程式伺服器
const express = require('express');
const router = express.Router();
//新增，載入 controller
const homeController = require('../controllers/home-controller');
const productController = require('../controllers/products-controller')
//新增這行，載入 admin.js
const admin = require('./modules/admin')

// 準備引入路由模組
// 商品資訊
router.get('/products/:id', productController.getProduct)

// 商品列表頁
router.get('/products', productController.getProducts)
router.use('/admin', admin);
//前台首頁
router.get('/', homeController.getHome);



// 匯出路由器
module.exports = router;