const form = document.getElementById("jobForm");

form.addEventListener("submit", function(e){

e.preventDefault();

let valid = true;

const name = document.getElementById("name");
const email = document.getElementById("email");
const phone = document.getElementById("phone");

document.getElementById("nameError").textContent="";
document.getElementById("emailError").textContent="";
document.getElementById("phoneError").textContent="";

if(name.value.trim()===""){
document.getElementById("nameError").textContent="Name is required";
valid=false;
}

if(email.value.trim()===""){
document.getElementById("emailError").textContent="Email is required";
valid=false;
}

if(phone.value.trim()===""){
document.getElementById("phoneError").textContent="Phone number is required";
valid=false;
}

if(valid){
document.getElementById("successMessage").textContent="Application Submitted Successfully!";
form.reset();
}

});


// smooth scroll

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

anchor.addEventListener("click", function(e){

e.preventDefault();

document.querySelector(this.getAttribute("href"))
.scrollIntoView({
behavior:"smooth"
});

});

});