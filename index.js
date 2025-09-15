let themeButton = document.getElementById("theme-button");

// Toggle Dark Mode function
const toggleDarkMode = () => {
    document.body.classList.toggle("dark-mode");
};

themeButton.addEventListener("click", toggleDarkMode);

// Initialize the signature count variable
let signatureCount = 0;

// Function to update the count
function updateSignatureCount() {
    signatureCount++; // Increment count by 1
    document.getElementById("signatureCount").textContent = signatureCount; // Display updated count

    // Show the modal after increasing the signature count
    showModal();
}

// Function to show the modal
const showModal = () => {
    const modal = document.getElementById("thanks-modal");
    modal.style.display = "flex"; // Display the modal

    // Add an event listener to close the modal when clicking outside
    modal.addEventListener("click", closeModalOnClickOutside);
};

// Function to close the modal if clicked outside the modal content
const closeModalOnClickOutside = (event) => {
    const modal = document.getElementById("thanks-modal");
    if (event.target === modal) {
        hideModal(); // Close the modal
    }
};

// Function to hide the modal
const hideModal = () => {
    const modal = document.getElementById("thanks-modal");
    modal.style.display = "none";

    // Remove the event listener to prevent multiple listeners
    modal.removeEventListener("click", closeModalOnClickOutside);
};

// Function to validate the form fields and add signature
const validateForm = () => {
    let containsErrors = false;

    // Get form elements
    var petitionInputs = document.getElementById("sign-petition").elements;

    // Create the person object from form inputs
    const person = {
        name: petitionInputs["name"].value.trim(),
        hometown: petitionInputs["hometown"].value.trim(),
        email: petitionInputs["email"].value.trim()
    };

    // Loop through form elements to check for errors
    for (let i = 0; i < petitionInputs.length; i++) {
        let input = petitionInputs[i];

        // Skip the submit button
        if (input.type !== "submit") {
            // Check if the input is invalid (less than 2 characters)
            if (input.value.trim().length < 2) {
                containsErrors = true; // Set error flag
                input.classList.add('error'); // Add error class
                input.setCustomValidity(`Please enter a valid ${input.name}.`); // Set custom validation message
            } else {
                input.classList.remove('error'); // Remove error class if valid
                input.setCustomValidity(""); // Clear validation message
            }
        }
    }

    // If no errors, add the signature
    if (!containsErrors) {
        addSignature(person); // Pass the person object to addSignature
        containsErrors = false; // Reset the error flag
    } else {
        alert("Please fill in all fields with at least 2 characters."); // Alert for invalid input
    }
};

// Function to add a new signature and show modal
const addSignature = (person) => {
    let newSignature = document.createElement("p");
    newSignature.textContent = `🖊️ ${person.name} from ${person.hometown} supports this.`;

    let signaturesSection = document.querySelector(".signatures");
    signaturesSection.appendChild(newSignature);

    // Reset the form
    document.getElementById("sign-petition").reset();

    // Update the signature count
    updateSignatureCount();

    // Show the modal after successful signature
    toggleModal(person);  // Call toggleModal after adding the signature
};

// Function to toggle the modal that thanks the user
const toggleModal = (person) => {
    const modal = document.getElementById("thanks-modal");
    const modalContent = document.getElementById("thanks-modal-content"); // Correct content element
    const modalImage = modal.querySelector("img"); // Correct image selector

    // Update the modal content
    modalContent.textContent = `Thank you so much ${person.name}! ${person.hometown} represent!`;

    // Show the modal
    modal.style.display = "flex"; 

    // Animate the image (scale up and down)
    let scaleFactor = 1;
    let intervalId = setInterval(() => {
        scaleFactor = scaleFactor === 1 ? 0.8 : 1; // Toggle scale
        modalImage.style.transform = `scale(${scaleFactor})`;
    }, 500); // Change scale every 0.5s

    setTimeout(() => {
        hideModal();
        clearInterval(intervalId); // Stop animation when modal disappears
    }, 4000); // Close modal after 4 seconds
};

// Query for the button that triggers signature submission
let petitionForm = document.getElementById("sign-petition");

// Add event listener for the "submit" event to validate and submit the signature
petitionForm.addEventListener("submit", (event) => {
    event.preventDefault(); // Prevent default form submission
    validateForm(); // Validate the form
});
