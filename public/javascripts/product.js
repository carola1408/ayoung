// 抓大圖
const mainImage = document.querySelector('#main-product-image');
// 抓所有縮圖
const thumbs = document.querySelectorAll('.product-info__thumb');
if (mainImage && thumbs.length > 0) {
  // 預設第一張有藍框
  thumbs[0].classList.add('active');
  // 幫每個縮圖加事件
  thumbs.forEach((thumb) => {
    // 監聽點擊
    thumb.addEventListener('click', () => {
      // 移除所有 active
      thumbs.forEach(item => {
        item.classList.remove('active')
      });
      // 目前縮圖加 active
      thumb.classList.add('active')
      // 取得縮圖的圖片網址
      const newImage = thumb.dataset.image
      if (newImage) {
        // 切換主圖
        mainImage.src = newImage
      };
      console.log(thumb.dataset.image)
    })
  })
}
// 規格選取 active 
const optionGroups = document.querySelectorAll('.product-info__option');
optionGroups.forEach((group) => {
  const buttons = group.querySelectorAll('.option-btn');
  // 預設選中 
  if (buttons.length > 0) {
    buttons[0].classList.add('active')
  };
  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      buttons.forEach((item) => {
        item.classList.remove('active')
      });
      button.classList.add('active');
    })
  })
})