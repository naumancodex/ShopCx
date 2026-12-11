// ABOUT US
const aboutBtn = document.querySelector(".about-btn");
const aboutOverlay = document.getElementById("aboutOverlay");

function openAbout() {
  aboutOverlay.classList.add("active");
}

function closeAbout() {
  aboutOverlay.classList.remove("active");
}

aboutBtn.addEventListener("click", function (e) {
  e.preventDefault();
  openAbout();
});
// Close when clicking outside the popup
aboutOverlay.addEventListener("click", function (e) {
  if (e.target === aboutOverlay) {
    closeAbout();
  }
});
// Close with Escape key
document.addEventListener("keydown", function (e) {
  if (e.key === "Escape") {
    closeAbout();
  }
});

/// CONTACT US ///
const contact = document.querySelector(".contact-btn");
const wrapper = document.querySelector(".contact-wrapper");
const note = document.getElementById("contactNote");

// Open and close dropdown
function toggleContact() {
  note.classList.toggle("active");
}

// Contact button click
contact.addEventListener("click", function (e) {
  e.preventDefault();
  toggleContact();
});

// Close when clicking outside
document.addEventListener("click", function (e) {

  if (!wrapper.contains(e.target)) {
    note.classList.remove("active");
  }

});

// Close with Escape
document.addEventListener("keydown", function (e) {
  if (e.key === "Escape") {
    note.classList.remove("active");
  }
});
