const cartButtons = document.querySelectorAll(".cart-btn");
const buyButtons = document.querySelectorAll(".buy-btn");

cartButtons.forEach(button => {
  button.addEventListener("click", () => {
    alert("Item added to cart 🛒");
  });
});

buyButtons.forEach(button => {
  button.addEventListener("click", () => {
    alert("Proceeding to checkout ✨");
  });
});