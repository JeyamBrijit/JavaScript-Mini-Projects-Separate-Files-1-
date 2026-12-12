const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach((item) => {
  const question = item.querySelector(".question");

  question.addEventListener("click", () => {
    const wasOpen = item.classList.contains("active");

    // Close all answers first.
    faqItems.forEach((otherItem) => {
      otherItem.classList.remove("active");
      otherItem.querySelector(".question").setAttribute("aria-expanded", "false");
    });

    // Open the selected answer if it was previously closed.
    if (!wasOpen) {
      item.classList.add("active");
      question.setAttribute("aria-expanded", "true");
    }
  });
});
