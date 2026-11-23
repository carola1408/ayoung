const dayjs = require('dayjs');
module.exports = {
  currentYear: () => dayjs().year()//取得當年年份作為 currentYear 的屬性值，並導出
}

// quantity select Helper
module.exports = {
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
  }
};
