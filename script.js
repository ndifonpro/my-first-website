
// Get the button and message elements from the HTML
const welcomeButton = document.getElementById("welcomeButton");
const message = document.getElementById("message");

// Listen for a click on the button
welcomeButton.addEventListener("click", function () {

    // Display a message when the button is clicked
    message.textContent = "Congratulations! Your JavaScript is working!";

    // Change the button text
    welcomeButton.textContent = "You Clicked Me!";

});
