const contactForm = document.querySelector("form");

contactForm.addEventListener("submit", function(event){
  event.preventDefault();
  alert("Your message has been sent successfully ✨");
});

const faqBoxes = document.querySelectorAll(".faq-box");

faqBoxes.forEach(box => {
  box.addEventListener("click", () => {
    box.classList.toggle("active");
  });
});