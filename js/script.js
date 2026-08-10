"use strict";

// GIT417 Final Project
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

//Artwork switcher
//These objects store information for each artwork

const artwork1 ={

    title: "Franken Bride", 
    image: "images/franken_bride.jpg",
    description:`A dark fantasy digital illustration inspired by transformation, beauty, and gothic 
    character design`

};

const artwork2 ={

    title: "Azul, Por Ti", 
    image: "images/garcia_azul_por_ti.jpg",
    description:`A portrait inspired by Mexican cultural symbolism, bold color, 
    and expressive character design.`

};

const artwork3 ={

    title: "Vil's Alice", 
    image: "images/vils_alice.jpg",
    description:`A dark fantasy digital illustration inspired by Alice in Wonderland.`

};

const artwork4 = {
    title: "Cosa Nostra",
    image: "images/garcia_cosa_nostra.jpg",
    description: `Inspired by Chicano culture, Mexican symbolism, and darker themes, this piece explores identity, 
    heritage, and visual storytelling.`
};

//Get artwork elements from the page
const artImage = document.getElementById("artImage");
const artTitle = document.getElementById("artTitle");
const artDescription = document.getElementById("artDescription");

//This function updates the displayed artwork
function showArtwork(artwork){
    artImage.src = artwork.image;
    artTitle.textContent = artwork.title;
    artDescription.textContent = artwork.description;

}

//button click events for each artwork
document.getElementById("art1Btn").addEventListener("click", function(){
    showArtwork(artwork1);
});
document.getElementById("art2Btn").addEventListener("click", function(){
    showArtwork(artwork2);
});
document.getElementById("art3Btn").addEventListener("click", function(){
    showArtwork(artwork3);
});
document.getElementById("art4Btn").addEventListener("click", function(){
    showArtwork(artwork4);
});

document.getElementById("gallery1").addEventListener("click", function(){
    showArtwork(artwork1);
});
document.getElementById("gallery2").addEventListener("click", function(){
    showArtwork(artwork2);
});
document.getElementById("gallery3").addEventListener("click", function(){
    showArtwork(artwork3);
});
document.getElementById("gallery4").addEventListener("click", function(){
    showArtwork(artwork4);
});


//guessing game lets user guess a number between 1 an 10
 const guessInput = document.getElementById("guessInput");
 const guessBtn = document.getElementById("guessBtn");
 const gameResult = document.getElementById("gameResult");

 //event listener
 guessBtn.addEventListener("click", function(){
    //store the users guess as a number
    let userGuess = Number(guessInput.value);

    //generate random number 1-10
    let randomNumber = Math.floor(Math.random()* 10) + 1;

    //make sure the user enters a number in the correct range
    if(userGuess < 1 || userGuess >10 || guessInput.value === ""){

        gameResult.textContent = "Please enter a number between 1 and 10.";
    }else if(userGuess === randomNumber){

        gameResult.textContent = `You guessed ${userGuess}. The random number was ${randomNumber}. You win!`;
        

    }else{

        gameResult.textContent = `You guessed ${userGuess}. The random number was ${randomNumber}. Try again!`;
    }

 });

 //image group elements
 const imageModal = document.getElementById("imageModal");
 const modalImage = document.getElementById("modalImage");
 const closeModal = document.getElementById("closeModal");

 //gallery images
 const galleryImages = document.querySelectorAll(".galleryItem img");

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
 


 