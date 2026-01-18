
  document.addEventListener("DOMContentLoaded", function () {
    //Toggle mobile navigation menu
    const toggleButton = document.querySelector(".menu-toggle");
    const navLinks = document.querySelector(".nav-links");

    toggleButton.addEventListener("click", function () {
      navLinks.classList.toggle("active");
    });

    //Button click feedback
    const volunteerBtn = document.querySelector(".btn.green");
    const seniorBtn = document.querySelector(".btn.yellow");

    volunteerBtn.addEventListener("click", function (e) {
      e.preventDefault();
      alert("Thank you for your interest in volunteering!We'll guide you through registration soon.");
    });

    seniorBtn.addEventListener("click", function (e) {
      e.preventDefault();
      alert("Welcome!Let's help you register and connect with a caring volunteer.");
    });

    //Smooth scroll (optional: if you link to sections like #about)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener("click", function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute("href"));
        if (target) {
          target.scrollIntoView({ behavior: "smooth" });
        }
      });
    });

    //Accessibility: Close menu on outside click (optional)
    document.addEventListener("click", function (e) {
      if (!navLinks.contains(e.target) && !toggleButton.contains(e.target)) {
        navLinks.classList.remove("active");
      }
    });
  });
