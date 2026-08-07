// 載入 express 並建構應用程式伺服器
const express = require('express');
const routes = require('./routes');

const app = express();
//設定 port
const port = process.env.PORT || 3000

//設定路由
app.use(routes)

// 啟動伺服器
app.listen(port, () => {
  console.info(`App is running on port ${port}`)
});

// 匯出路由器
module.exports = app