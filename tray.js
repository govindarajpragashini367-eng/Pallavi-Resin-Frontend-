const orderButtons = document.querySelectorAll(".tray-card button");

orderButtons.forEach(button => {
  button.addEventListener("click", () => {
    alert("Your resin tray order has been added ✨");
  });
});