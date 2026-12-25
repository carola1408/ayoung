// 載入 express 並建構應用程式伺服器
const express = require('express');
const flash = require('connect-flash')
const session = require('express-session');
const connectMongo = require('connect-mongo');
const MongoStore = connectMongo.MongoStore || connectMongo.default || connectMongo;
const usePassport = require('./config/passport');
const routes = require('./routes');
const handlebarsHelpers = require('./helpers/handlebars-helpers')
// 使用了新版的express-handlebars
const { engine } = require('express-handlebars');
// 引入套件 method-override
const methodOverride = require('method-override');
const db = require('./config/mongoose');
const cookieParser = require('cookie-parser');
const app = express();


//設定 port
const port = process.env.PORT || 3000;
const SESSION_SECRET = process.env.SESSION_SECRET || 'secret'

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
app.set('trust proxy', 1); // Railway 反向代理下，若 cookie 設 secure: true 必加
app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  store: MongoStore.create({
    mongoUrl: process.env.MONGODB_URI,
    ttl: 14 * 24 * 60 * 60
  }),
  cookie: {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    maxAge: 14 * 24 * 60 * 60 * 1000
  }
}));

// 掛載套件
app.use(flash());
app.use(cookieParser());
// 購物車 Badge
app.use((req, res, next) => {
  // 從 Session 取得 購物車資料
  const cart = req.session?.cart || [];
  // 計算購物車總數量
  const cartCount = cart.reduce((sum, item) => sum + (Number(item.quantity) || 0), 0);
  // 提供給所有 hbs 使用
  res.locals.cartCount = cartCount;
  // 訊息
  res.locals.success_messages = req.flash ? req.flash('success_messages') : [];  // 設定 success_msg 訊息
  res.locals.error_messages = req.flash ? req.flash('error_messages') : [];  // 設定 warning_msg 訊息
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
app.listen(port, () => {
  console.info(`App is running on port ${port}`)
});

// 匯出路由器
module.exports = app