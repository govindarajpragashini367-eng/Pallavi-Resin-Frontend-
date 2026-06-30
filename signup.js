const signupForm = document.querySelector("form");

signupForm.addEventListener("submit", function(event){

  event.preventDefault();

  const name = document.querySelector('input[type="text"]').value;

  const email = document.querySelector('input[type="email"]').value;

  const passwords = document.querySelectorAll('input[type="password"]');

  const password = passwords[0].value;

  const confirmPassword = passwords[1].value;

  if(name === "" || email === "" || password === "" || confirmPassword === ""){

    alert("Please fill all fields!");

  }

  else if(password !== confirmPassword){

    alert("Passwords do not match!");

  }

  else{

    alert("Account Created Successfully ✨");

    window.location.href = "login.html";

  }

});