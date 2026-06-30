const forgotForm = document.querySelector("form");

forgotForm.addEventListener("submit", function(event){

  event.preventDefault();

  const email = document.querySelector('input[type="email"]').value;

  if(email === ""){

    alert("Please enter your email!");

  }

  else{

    alert("Password reset link sent successfully ✨");

    window.location.href = "login.html";

  }

});