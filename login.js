// LOGIN FORM

const loginForm = document.querySelector("form");

loginForm.addEventListener("submit", function(event){

  event.preventDefault();

  const email = document.querySelector('input[type="email"]').value;

  const password = document.querySelector('input[type="password"]').value;

  if(email === "" || password === ""){

    alert("Please fill all fields!");

  }
  else{

    alert("Login Successful ✨");

    // Redirect to homepage
    window.location.href = "index.html";

  }

});