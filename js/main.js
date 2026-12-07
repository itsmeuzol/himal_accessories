// Load a small HTML file into an element on the page
function loadPart(id, file, afterLoad) {
  fetch(file)
    .then(function (response) {
      return response.text();
    })
    .then(function (html) {
      document.getElementById(id).innerHTML = html;
      if (afterLoad) {
        afterLoad();
      }
    });
}

// Open and close the menu on small screens
function setupMenu() {
  var button = document.querySelector(".nav-toggle");
  var menu = document.querySelector("#main-nav");

  button.addEventListener("click", function () {
    menu.classList.toggle("open");

    if (menu.classList.contains("open")) {
      button.setAttribute("aria-expanded", "true");
    } else {
      button.setAttribute("aria-expanded", "false");
    }
  });
}

// Highlight the link of the page we are on
function markCurrentPage() {
  var page = window.location.pathname.split("/").pop();
  if (page === "") {
    page = "index.html";
  }

  var links = document.querySelectorAll("#main-nav a");
  for (var i = 0; i < links.length; i++) {
    if (links[i].getAttribute("href") === page) {
      links[i].setAttribute("aria-current", "page");
    }
  }
}

// Load header and footer
loadPart("site-header", "includes/header.html", function () {
  setupMenu();
  markCurrentPage();
});
loadPart("site-footer", "includes/footer.html");

// ===== Gallery lightbox =====
var lightbox = document.querySelector("#lightbox");

if (lightbox) {
  var thumbs = document.querySelectorAll(".thumb");
  var bigImage = document.querySelector("#lightbox-img");
  var closeButton = document.querySelector("#lightbox-close");
  var lastThumb = null;

  // Show the lightbox with the clicked photo
  function openLightbox(thumb) {
    var smallImage = thumb.querySelector("img");
    bigImage.src = smallImage.src;
    bigImage.alt = smallImage.alt;
    lightbox.classList.add("open");
    lastThumb = thumb;
    closeButton.focus();
  }

  // Hide the lightbox and return to the thumbnail
  function closeLightbox() {
    lightbox.classList.remove("open");
    if (lastThumb) {
      lastThumb.focus();
    }
  }

  // Click on each thumbnail
  for (var i = 0; i < thumbs.length; i++) {
    thumbs[i].addEventListener("click", function () {
      openLightbox(this);
    });
  }

  // Close button
  closeButton.addEventListener("click", closeLightbox);

  // Click on the dark background (not on the photo)
  lightbox.addEventListener("click", function (event) {
    if (event.target === lightbox) {
      closeLightbox();
    }
  });

  // Esc key
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && lightbox.classList.contains("open")) {
      closeLightbox();
    }
  });
}


// ===== Contact form validation =====
var contactForm = document.querySelector("#contact-form");

if (contactForm) {
  var successBox = document.querySelector("#form-success");

  // Check one field and show or clear its error message
  function checkField(field) {
    var errorBox = document.querySelector("#" + field.id + "-error");
    var message = "";

    if (field.validity.valueMissing) {
      message = "Please fill in this field.";
    } else if (field.validity.typeMismatch) {
      message = "Please enter a valid email address, like name@example.com.";
    } else if (field.validity.tooShort) {
      message = "Please type at least " + field.minLength + " characters.";
    } else if (field.validity.patternMismatch) {
      message = "Please enter a 10 digit phone number, numbers only.";
    }

    errorBox.textContent = message;

    if (message === "") {
      field.classList.remove("invalid");
      field.removeAttribute("aria-invalid");
      return true;
    } else {
      field.classList.add("invalid");
      field.setAttribute("aria-invalid", "true");
      return false;
    }
  }

  var fields = contactForm.querySelectorAll("input, select, textarea");

  // Check each field when the user leaves it
  for (var j = 0; j < fields.length; j++) {
    fields[j].addEventListener("blur", function () {
      checkField(this);
    });
  }

  // When the form is submitted
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    var allGood = true;
    var firstBad = null;

    for (var k = 0; k < fields.length; k++) {
      if (!checkField(fields[k])) {
        allGood = false;
        if (firstBad === null) {
          firstBad = fields[k];
        }
      }
    }

    if (allGood) {
      successBox.textContent = "Thank you! Your message has been checked. This is a prototype, so nothing was sent.";
      successBox.classList.add("show");
      contactForm.reset();
      successBox.focus();
    } else {
      successBox.classList.remove("show");
      firstBad.focus();
    }
  });
}