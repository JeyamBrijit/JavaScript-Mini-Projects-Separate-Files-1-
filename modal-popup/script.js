const openModal = document.getElementById("openModal");
const closeModal = document.getElementById("closeModal");
const modalOverlay = document.getElementById("modalOverlay");
const contactForm = document.getElementById("contactForm");

function showModal() {
  modalOverlay.classList.add("show");
  modalOverlay.setAttribute("aria-hidden", "false");
  document.getElementById("name").focus();
}

function hideModal() {
  modalOverlay.classList.remove("show");
  modalOverlay.setAttribute("aria-hidden", "true");
  openModal.focus();
}

openModal.addEventListener("click", showModal);
closeModal.addEventListener("click", hideModal);

// Close when the user clicks the dark overlay.
modalOverlay.addEventListener("click", (event) => {
  if (event.target === modalOverlay) hideModal();
});

// Close with the Escape key.
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modalOverlay.classList.contains("show")) {
    hideModal();
  }
});

// Front-end demo form: validates inputs and displays a confirmation.
contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.getElementById("name").value.trim();
  alert("Thank you, " + name + "! Your form was submitted.");
  contactForm.reset();
  hideModal();
});
