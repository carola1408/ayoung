// 載入 express 並建構應用程式伺服器
const express = require('express');
const flash = require('connect-flash')
const session = require('express-session');
const usePassport = require('./config/passport');
const routes = require('./routes');
const handlebarsHelpers = require('./helpers/handlebars-helpers')
// 使用了新版的express-handlebars
const { engine } = require('express-handlebars');
// 引入套件 method-override
const methodOverride = require('method-override');
const db = require('./config/mongoose');
const { mysqlPool } = require('./config/mysql');
const cookieParser = require('cookie-parser');
const app = express();
// 環境變數
require('dotenv').config();

//設定 port
const port = process.env.PORT || 3000;
// 從環境變數取得 Session Secret
const SESSION_SECRET = process.env.SESSION_SECRET;

// 註冊 Handlebars 樣板引擎，並指定副檔名為 .hbs
app.engine('hbs', engine({ defaultLayout: 'main', extname: '.hbs', helpers: handlebarsHelpers }));
// 設定使用 Handlebars 做為樣板引擎
app.set('view engine', 'hbs');

// setting static files 靜態檔案設定要放在路由之前
app.use(express.static('public'));
// 用 app.use 規定每一筆請求都需要透過 body-parser 進行前置處理
app.use(express.urlencoded({ extended: true }));
// 使用 method-override
app.use(methodOverride('_method'));
// Session
app.use(session({
  secret: SESSION_SECRET,
  resave: false,
  saveUninitialized: false
}));

// 掛載套件
app.use(flash());
app.use(cookieParser());
// 購物車 Badge
app.use((req, res, next) => {
  // 從 Session 取得 購物車資料
  const cart = req.session.cart || []
  // 計算購物車總數量
  const cartCount = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );
  // 提供給所有 hbs 使用
  res.locals.cartCount = cartCount;
  // 訊息
  res.locals.success_messages = req.flash('success_messages')  // 設定 success_msg 訊息
  res.locals.error_messages = req.flash('error_messages')  // 設定 warning_msg 訊息
  // 繼續執行下一個 Middleware 或 Controller
  next();
})
// 呼叫 Passport 函式並傳入 app，這條要寫在路由之前
usePassport(app);
// 設定本地變數 res.locals
app.use((req, res, next) => {
  res.locals.isAuthenticated = req.isAuthenticated();// 回傳 true 或 false (若有使用 Passport.js)
  res.locals.user = req.user;// 傳遞使用者資料
  next();// 無論有沒有登入，都直接放行！
});
//設定路由
app.use(routes);


// 啟動伺服器
let server;
async function startServer() {
  await db.connectMongo();
  if (process.env.MYSQL_URL) {
    const conn = await mysqlPool.getConnection();
    conn.release();
  }
  server = app.listen(port, () => {
    console.info(`App is running on port ${port}`);
  });
}

startServer().catch((err) => {
  console.error('Server startup failed', err);
  process.exit(1);
});

// 優雅關閉（避免 Railway 重啟時殘留連線）
let isShuttingDown = false;

const shutdown = async (signal) => {
  if (isShuttingDown) return;
  isShuttingDown = true;
  console.info(`Received ${signal}, closing connections...`);

  // 1. 保底機制：超過 8 秒強制結束，避免被 Railway 直接 SIGKILL 而沒關 DB
  const forceExit = setTimeout(() => {
    console.error('Forced shutdown due to timeout');
    process.exit(1);
  }, 8000);
  forceExit.unref();

  const closeDbs = async () => {
    try {
      await db.closeMongo();
      if (process.env.MYSQL_URL && mysqlPool) {
        await mysqlPool.end();
      }
      console.info('All connections closed cleanly.');
      process.exit(0);
    } catch (err) {
      console.error('Error during DB shutdown:', err);
      process.exit(1);
    }
  };

  if (server) {
    server.close(() => {
      closeDbs();
    });
    // 2. Node 18.2+ 內建：強制切斷閒置的 Keep-Alive 連線，加速 server.close() 完成
    server.closeIdleConnections?.();
  } else {
    await closeDbs();
  }
};

process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));

// 匯出路由器
module.exports = app