function validatePassword(password) {
  // 僅允許英數字、至少 8 碼、必須同時包含英文與數字
  const regex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;

  if (!regex.test(password)) {
    return {
      isValid: false,
      message: "密碼須為至少 8 碼的英文與數字混合，英文大小寫皆可。"
    };
  }

  return {
    isValid: true,
    message: "密碼格式正確！"
  };
}