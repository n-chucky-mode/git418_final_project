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

