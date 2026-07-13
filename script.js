const form = document.getElementById("contactForm");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");

const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const messageError = document.getElementById("messageError");

const successMessage = document.getElementById("successMessage");

form.addEventListener("submit", function(e){

e.preventDefault();

nameError.textContent="";
emailError.textContent="";
messageError.textContent="";
successMessage.textContent="";

let valid=true;

if(nameInput.value.trim()==""){
nameError.textContent="Please enter your name";
valid=false;
}

const emailPattern=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if(emailInput.value.trim()==""){
emailError.textContent="Please enter your email";
valid=false;
}
else if(!emailPattern.test(emailInput.value)){
emailError.textContent="Invalid email";
valid=false;
}

if(messageInput.value.trim()==""){
messageError.textContent="Please enter your message";
valid=false;
}

if(valid){
successMessage.textContent="Form submitted successfully!";
form.reset();
}

});

const themeToggle=document.getElementById("themeToggle");

themeToggle.addEventListener("click",function(){

document.body.classList.toggle("dark-mode");

if(document.body.classList.contains("dark-mode")){
themeToggle.textContent="☀️ Light Mode";
}
else{
themeToggle.textContent="🌙 Dark Mode";
}

});