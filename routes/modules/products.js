// 載入 express 並建構應用程式伺服器
const express = require('express');
const router = express.Router();

const productController = require('../../controllers/products-controller');

// 準備引入路由模組

// 商品資訊
router.get('/:id', productController.getProduct);
// 商品列表頁
router.get('/', productController.getProducts);

// 匯出路由器
module.exports = router;