// 載入 express 並建構應用程式伺服器
const express = require('express');
const router = express.Router();

const cartController = require('../../controllers/cart-controller');

// 準備引入路由模組
// 購物車頁面
router.get('/', cartController.getCart);
// 新增商品到購物車
router.post('/', cartController.postCart);
// 修改數量到購物車
router.patch('/:id', cartController.patchCart);
// 刪除購物車數量
router.delete('/:id', cartController.deleteCart);

// 匯出路由器
module.exports = router;