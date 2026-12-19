/* jshint esversion: 6, browser: true */

/* HOME PAGE - "YOUR ADVENTURE STARTS HERE"
   Clicking one of the three step cards swaps the title, description
   and link shown underneath it. */

document.addEventListener("DOMContentLoaded", () => {

  const stepsData = [
    {
      title: "Discover Ireland",
      description: "Browse our collection of real Irish experiences, from local sporting events to some gas cultural adventures!",
      linkText: "Browse Experiences",
      linkHref: "experiences.html"
    },
    {
      title: "Tell us your plans",
      description: "Choose an experience, then select a preferred date and finally complete our enquiry form. Note: this demonstration does not make a confirmed booking.",
      linkText: "Go to Enquiry Form",
      linkHref: "contact.html"
    },
    {
      title: "Make memories",
      description: "Did you know Ireland has more Nobel Prize winners for Literature per capita than anywhere in the world? Discover the stories, landscapes and local traditions that make Ireland such a special destination.",
      linkText: "Learn About Us",
      linkHref: "about.html"
    }
  ];

  const stepButtons = document.querySelectorAll(".step-card");
  const stepTitle = document.getElementById("stepTitle");
  const stepDescription = document.getElementById("stepDescription");
  const stepLink = document.getElementById("stepLink");

  if (!stepButtons.length || !stepTitle) return;

  stepButtons.forEach((btn) => {
    btn.addEventListener("click", function () {
      const index = Number(this.getAttribute("data-step"));
      const selected = stepsData[index];

      stepButtons.forEach((otherBtn) => {
        otherBtn.classList.remove("active");
        otherBtn.setAttribute("aria-pressed", "false");
      });

      this.classList.add("active");
      this.setAttribute("aria-pressed", "true");

      stepTitle.textContent = selected.title;
      stepDescription.textContent = selected.description;
      stepLink.textContent = selected.linkText;
      stepLink.setAttribute("href", selected.linkHref);
    });
  });

});
