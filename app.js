// 載入 express 並建構應用程式伺服器
const express = require('express');
const routes = require('./routes');
// 引入 express-handlebars
const handlebars = require('express-handlebars');
const app = express();
//設定 port
const port = process.env.PORT || 3000
// 註冊 Handlebars 樣板引擎，並指定副檔名為 .hbs
app.engine('hbs', handlebars({ extname: '.hbs' }));
// 設定使用 Handlebars 做為樣板引擎
app.set('view engine', 'hbs');

//設定路由
app.use(routes)

// 啟動伺服器
app.listen(port, () => {
  console.info(`App is running on port ${port}`)
});

// 匯出路由器
module.exports = app