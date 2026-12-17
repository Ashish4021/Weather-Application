let form = document.getElementById("registrationForm");

let name = document.getElementById("name");
let email = document.getElementById("email");
let phone = document.getElementById("phone");
let password = document.getElementById("password");
let confirmPassword = document.getElementById("confirmPassword");

let nameError = document.getElementById("nameError");
let emailError = document.getElementById("emailError");
let phoneError = document.getElementById("phoneError");
let passwordError = document.getElementById("passwordError");
let confirmPasswordError = document.getElementById("confirmPasswordError");

let emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
let phoneNumber = /^[0-9]{10}$/;

let successMessage = document.getElementById("successMessage");

form.addEventListener("submit", function(event){
    event.preventDefault();

    let isValid = true;

    if(name.value.trim() === ""){
        nameError.textContent = "Name is required";
              isValid = false;
    }else{
        nameError.textContent = "";
    }

    if(email.value.trim() === ""){
        emailError.textContent = "Email is required";
              isValid = false;
    }else if(!emailPattern.test(email.value)){
        emailError.textContent = "Please enter a valid email";
              isValid = false;
    }else{
        emailError.textContent = "";
    }

    if(phone.value.trim() === ""){
        phoneError.textContent = "Phone Number is required";
              isValid = false;
    }else if(!phoneNumber.test(phone.value) || phone.value.length != 10){
        phoneError.textContent = "Phone number must be 10 digit";
              isValid = false;
    }else{
        phoneError.textContent = "";
    }

     if(password.value.trim() === ""){
         passwordError.textContent = "Password is required";
               isValid = false;
    }else if(password.value.length < 8){
       passwordError.textContent = "Minimum 8 characters required";
             isValid = false;
    }else{
        passwordError.textContent = "";
    }

     if(confirmPassword.value.trim() === ""){
      confirmPasswordError.textContent = "Confirm_Password should not be empty";
            isValid = false;
    }else if(confirmPassword.value !== password.value){
       confirmPasswordError.textContent = "Confirm_Password should be same as password";
             isValid = false;
    }else{
        confirmPasswordError.textContent = "";
    }

    if(isValid){
        successMessage.textContent = "Registration Successful!";
        form.reset();
    }else{
        successMessage="";
    }

});    