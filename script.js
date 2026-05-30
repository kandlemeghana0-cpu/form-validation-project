document.getElementById("contactForm").addEventListener("submit", function(event){

event.preventDefault();

let name = document.getElementById("name").value;
let email = document.getElementById("email").value;
let phone = document.getElementById("phone").value;
let message = document.getElementById("message").value;

let error = document.getElementById("error");

if(name==="" || email==="" || phone==="" || message===""){
error.innerHTML = "All fields are required!";
return;
}

let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

if(!email.match(emailPattern)){
error.innerHTML = "Enter a valid email address!";
return;
}

error.style.color="green";
error.innerHTML="Form Submitted Successfully!";
});