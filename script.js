// Get the menu button
const menuToggle = document.getElementById("menuToggle");

// Get the navigation links
const navLinks = document.getElementById("navLinks");

// Listen for clicks on the menu button
menuToggle.addEventListener("click", function () {
  // Show or hide the navigation links
  navLinks.classList.toggle("active");

  // Update accessibility state
  const isExpanded = navLinks.classList.contains("active");
  menuToggle.setAttribute("aria-expanded", isExpanded);

  // Change the menu icon
  menuToggle.textContent = isExpanded ? "✕" : "☰";
});

// Close menu after clicking a navigation link
const navigationItems = navLinks.querySelectorAll("a");

navigationItems.forEach(function (link) {
  link.addEventListener("click", function () {
    navLinks.classList.remove("active");
    menuToggle.textContent = "☰";
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// My developer profile
const developer = {
  name: "Wanyu N Ndifon",
  goal: "Full-Stack Developer",
  skills: ["HTML", "CSS", "JavaScript"],
  isLearning: true,
};

// Function to generate my profile
function displayProfile() {
  const profileMessage =
    "My name is " +
    developer.name +
    ". My goal is to become a " +
    developer.goal +
    ". I am learning " +
    developer.skills.join(", ") +
    ".";

  console.log(profileMessage);

  return profileMessage;
}

// Display profile in the browser console
displayProfile();

const profileButton = document.getElementById("profileButton");
const profileMessage = document.getElementById("profileMessage");

profileButton.addEventListener("click", function () {
  profileMessage.textContent =
    "I am learning HTML, CSS and JavaScript. " +
    "My goal is to become a full-stack web and mobile developer.";

  profileButton.textContent = "Profile Displayed";
});

//Form Validation

// Select the contact form
const contactForm = document.getElementById("contactForm");

// Select the feedback paragraph
const formFeedback = document.getElementById("formFeedback");

// Listen for form submission
contactForm.addEventListener("submit", function (event) {
  // Prevent the browser from reloading the page
  event.preventDefault();

  // Get the values entered by the visitor
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  // Check whether all fields are completed
  if (name === "" || email === "" || message === "") {
    formFeedback.textContent = "Please complete all fields.";
    formFeedback.style.color = "red";

    return;
  }

  // Check the email format
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailPattern.test(email)) {
    formFeedback.textContent = "Please enter a valid email address.";
    formFeedback.style.color = "red";

    return;
  }

  // Display success message
  formFeedback.textContent =
    "Thank you, " + name + "! Your message has passed validation.";

  formFeedback.style.color = "green";

  // Clear the form
  contactForm.reset();
});

// Connect frontend to backend
const checkBackendButton = document.getElementById("checkBackendButton");
const backendStatus = document.getElementById("backendStatus");

checkBackendButton.addEventListener("click", async () => {
  backendStatus.textContent = "Checking backend connection...";

  try {
    const response = await fetch("http://localhost:3000/api/status");

    const data = await response.json();

    backendStatus.textContent = `Application: ${data.application} | Status: ${data.status} | ${data.message}`;
  } catch (error) {
    backendStatus.textContent = "Unable to connect to the backend server.";
    console.error("Backend connection error:", error);
  }
});
