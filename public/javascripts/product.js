// ===== 商品圖片切換 =====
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

  const buttons =
    group.querySelectorAll('.option-btn');

  // 單一規格自動選取
  if (buttons.length === 1) {
    buttons[0].classList.add('active');
    const type =
      buttons[0].dataset.type;
    const value =
      buttons[0].dataset.value;
    if (type === '顏色') {
      document.querySelector('#selectedColor').value =
        value;
    }
    if (type === '款式') {
      document.querySelector('#selectedStyle').value =
        value;
    }
    if (type === '尺寸') {
      document.querySelector('#selectedSize').value =
        value;
    }
  }

  buttons.forEach((button) => {

    button.addEventListener('click', () => {

      buttons.forEach((item) => {
        item.classList.remove('active');
      });

      button.classList.add('active');
      const type =
        button.dataset.type;
      const value =
        button.dataset.value;
      if (type === '顏色') {
        document.querySelector('#selectedColor').value =
          value;
      }

      if (type === '款式') {
        document.querySelector('#selectedStyle').value =
          value;
      }

      if (type === '尺寸') {
        document.querySelector('#selectedSize').value =
          value;
      }
    });
  });

});
// 數量選擇器
// 第一步：抓元素
const minusBtn = document.querySelector('.minus');
const plusBtn = document.querySelector('.plus');
const qtyInput = document.querySelector('.qty-input');
// 建立一個更新按鈕狀態的函式
function updateQuantityButtonState() {
  const quantity = parseInt(qtyInput.value);
  if (quantity <= 1) {
    minusBtn.classList.add('disabled');
  } else {
    minusBtn.classList.remove('disabled');
  }
};

if (minusBtn && plusBtn && qtyInput) {
  updateQuantityButtonState();
  // 第二步：加號功能
  plusBtn.addEventListener('click', () => {
    // 讀取數量輸入框的值，並把字串轉成整數
    let currentValue = parseInt(qtyInput.value);
    if (currentValue < 999) {
      qtyInput.value = currentValue + 1
    };
    updateQuantityButtonState();
  });
  // 第三步：減號功能
  minusBtn.addEventListener('click', () => {
    // 讀取數量輸入框的值，並把字串轉成整數
    let currentValue = parseInt(qtyInput.value);
    if (currentValue > 1) {
      qtyInput.value = currentValue - 1
    };
    updateQuantityButtonState();
  });
}
//點擊規格寫入 hidden input
// const optionButtons = document.querySelectorAll('.option-btn');
// const selectedStyleInput = document.querySelector('#selectedStyle');
// if (selectedStyleInput) {
//   optionButtons.forEach(button => {
//     button.addEventListener('click', () => {
//       selectedStyleInput.value = button.dataset.value;
//     });
//   });
// };
// ===== Toast =====
// 顯示規格提醒 Modal
function showToast(message) {
  const modal =
    document.querySelector('#specWarningModal');
  const text = document.querySelector('.spec-warning-text');
  text.textContent = message;
  modal.style.display = 'flex';
  setTimeout(() => {
    modal.style.display = 'none';
  }, 2000);
}
// ===== 規格驗證 =====
const form =
  document.querySelector('#cart-form');

form.addEventListener('submit', (event) => {

  const selectedStyle =
    document.querySelector('#selectedStyle')?.value;

  const selectedSize =
    document.querySelector('#selectedSize')?.value;

  const hasStyleOptions =
    document.querySelectorAll('[data-type="款式"]').length > 1;

  const hasSizeOptions =
    document.querySelectorAll('[data-type="尺寸"]').length > 1;

  if (
    (hasStyleOptions && !selectedStyle) ||
    (hasSizeOptions && !selectedSize)
  ) {

    event.preventDefault();

    showToast('請先選擇商品規格');

    return;
  }

});
