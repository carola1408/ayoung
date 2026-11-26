const toast = document.querySelector('.toast-overlay');
if (toast) {
  setTimeout(() => {
    toast.remove();
  }, 2000);
}