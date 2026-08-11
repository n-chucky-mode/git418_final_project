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

/********************  jQuery UI Accordion ***************************** */
//creates an accordion for the print studio section 
$(function(){
    $("#accordion").accordion({
        collapsible: true,
        active: false
    });
});

//creates a carousel for the featured artwork
$(function(){
    $("#featuredCarousel").slick({
        arrows: true,
        dots: true,
        autoplay: false
    });
});

//stores artwork loaded from the json file
let artworkData =[];
//load artwork from json file
$.ajax({
    url: "data/artwork.json",
    dataType: "json",
    success: function(artworks){
        //store the artwork data for later use
        artworkData = artworks;
        //loop through each artwork object
        artworks.forEach(function(artwork){

            //create the html for each artwork card
            const artworkCard = `
            <div class = "artworkCard" >
            <img src="${artwork.image}" alt="${artwork.title}">
            <h3>${artwork.title}</h3>
            <p>${artwork.medium}</p>
            <p>${artwork.description}</p>
            <button type="button" class="favoriteBtn" data-id="${artwork.id}">
            save favorite
            </button>
            </div>
            `;
            //adds the artwork card to the page
            $("#artworkGrid").append(artworkCard);
        });
    },

    error: function(){
        $("#artworkGrid").html(
            "<p>Artwork could not be loaded at this time.</p>"
        );
    }
});
//save work as favorite
//this event runs whrn a save fav btn is clicked
$("#artworkGrid").on("click", ".favoriteBtn", function(){

        //get the artwork id stored in the button
        const artworkId = $(this).data("id");

        //find matching artwork in data
        const selectedArtwork = artworkData.find(function(artwork){
            return artwork.id === artworkId;
        });

        ///get favs already saved
        let favorites = JSON.parse(localStorage.getItem("favoriteArtworks")) || [];

        //check if artwork is already saved
        const alreadySaved = favorites.some(function(artwork){
            return artwork.id === selectedArtwork.id;
        });

        //add only if not saved
        if(!alreadySaved){
            favorites.push(selectedArtwork);

            //save the updated favs array
            localStorage.setItem(
                "favoriteArtworks",
                JSON.stringify(favorites)
            );
        }

        //display all saved favs
        displayFavorites(favorites);
        
});

//display the fav saved item
function displayFavorites(favorites){

    //clear current favs
    $("#favoriteDisplay").html("");

    favorites.forEach(function(artwork){
        const favoriteCard = `
        <div class = "favoriteCard">
        <img src = "${artwork.image}" alt = "${artwork.title}">
        <h3>${artwork.title}</h3>
        <p>${artwork.medium}</p>

        <button type="button"
        class="removeFavoriteBtn"
        data-id="${artwork.id}">
        Remove Favorite
        </button>
        </div>
        `;

        $("#favoriteDisplay").append(favoriteCard);

    });
}   
//remove artwork from favs
$("#favoriteDisplay").on("click", ".removeFavoriteBtn", function(){

    //get id of artwork being removed
    const artworkId = $(this).data("id");

    //get saved favs
    let favorites = JSON.parse(localStorage.getItem("favoriteArtworks")) || [];

    //remove selected art
    favorites = favorites.filter(function(artwork){
        return artwork.id !== artworkId;
    });

    //save updated artwork
    localStorage.setItem(
        "favoriteArtworks", JSON.stringify(favorites)
    );

    //update favs on page
    displayFavorites(favorites);

});
    
//load saved favs when the page opens
    const savedFavorites = JSON.parse(
    localStorage.getItem("favoriteArtworks")) || [];

    //display favorites already saved
    displayFavorites(savedFavorites);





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
 

//enlarge artwork when clicked
//get the image and alt text that were clicked
$("#artworkGrid").on("click", ".artworkCard img", function(){
const imageSource = $(this).attr("src");
const imageAlt = $(this).attr("alt");

//add them to the lightbox
$("#lightboxImage").attr("src", imageSource);
$("#lightboxImage").attr("alt", imageAlt);
//show lightbox
$("#artworkLightbox").addClass("showLightbox");

});

//close lightbox with the x function
$("#closeLightbox").on("click", function(event){
    event.stopPropagation();
    $("#artworkLightbox").removeClass("showLightbox");
});
 