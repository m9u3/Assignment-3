const contactPage = document.getElementById("contact-page");
const submitButton = document.getElementById("submit-button");

submitButton.addEventListener("click", function (event) {
  event.preventDefault();

  contactPage.innerHTML =
    "<p class='large-text'>Thank you for your message</p>";
});
