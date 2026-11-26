const dayjs = require('dayjs');
module.exports = {
  // Footer 年份
  currentYear: () => {
    return dayjs().year();
  },//取得當年年份作為 currentYear 的屬性值，並導出
  // quantity select Helper
  // 比較 a 和 b 是否相等
  eq: (a, b) => {
    return a === b;
  },
  range: (start, end) => {
    const result = []
    for (let i = start; i <= end; i++) {
      result.push(i)
    };
    return result
  },
  // 商品資料判斷
  // 是否存在需要選擇的規格
  hasOptions: (options) => {
    return options.some(
      option => option.values.length > 1
    );
  }
}



