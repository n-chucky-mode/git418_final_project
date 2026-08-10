"use strict";

// GIT418 Final Project
// Gloria Garcia

// JavaScript functionality will be added here throughout the project.

//Dark Mode Toggle 
//This button switches the page between lights and dark mode
const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function(){

    //toggle the dark mode class on the body
    document.body.classList.toggle("dark-mode");

    //change the button text depending on current mode
    if(document.body.classList.contains("dark-mode")){
        themeBtn.textContent = "Light Mode";

    }else{
        themeBtn.textContent = "Dark Mode";
    }
});

 //image group elements
 const imageModal = document.getElementById("imageModal");
 const modalImage = document.getElementById("modalImage");
 const closeModal = document.getElementById("closeModal");

 

 //open pop up when image is clicked
 galleryImages.forEach(function(image){

    image.addEventListener("click", function(){
        imageModal.style.display = "flex";
        modalImage.src = image.src;
    });
 });

 //close popup
 closeModal.addEventListener("click", function(){

    imageModal.style.display = "none";
 });

 

// Contact Form Validation
// This section checks the form before allowing the user to submit it

const contactForm = document.getElementById("contactForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const messageInput = document.getElementById("message");
const successMessage = document.getElementById("successMessage");

// Form error messages
const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const phoneError = document.getElementById("phoneError");
const contactMethodError = document.getElementById("contactMethodError");
const messageError = document.getElementById("messageError");

contactForm.addEventListener("submit", function(event){
    event.preventDefault();

    successMessage.innerHTML = "";

    nameError.textContent = "";
    emailError.textContent = "";
    phoneError.textContent = "";
    contactMethodError.textContent = "";
    messageError.textContent = "";

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phonePattern = /^\d{3}-\d{3}-\d{4}$/;

    const selectedContact = document.querySelector("input[name='contactMethod']:checked");

    let isValid = true;

    if(nameInput.value.trim() === ""){
        nameError.textContent = "Please enter your name.";
        isValid = false;
    }

    if(messageInput.value.trim() === ""){
        messageError.textContent = "Please enter a message.";
        isValid = false;
    }

    if(!selectedContact){
        contactMethodError.textContent =
        "Please choose whether you prefer to be contacted by phone or email.";
        isValid = false;
    }
    else if(selectedContact.value === "Email" && !emailPattern.test(emailInput.value)){
        emailError.textContent = "Please enter a valid email address.";
        isValid = false;
    }
    else if(selectedContact.value === "Phone" && !phonePattern.test(phoneInput.value)){
        phoneError.textContent =
        "Please enter a valid phone number using this format: 123-456-7890.";
        isValid = false;
    }

    if(isValid){
        const customer = {
            name: nameInput.value,
            email: emailInput.value,
            phone: phoneInput.value,
            preferredContact: selectedContact.value,
            message: messageInput.value
        };

        successMessage.innerHTML = `
            Thank you, ${customer.name}!<br>
            Preferred Contact: ${customer.preferredContact}<br>
            Message: ${customer.message}
        `;

        contactForm.reset();
    }
});
 


 