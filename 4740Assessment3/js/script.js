// Mobile navigation toggle
const navToggle = document.querySelector("#mobile-menu-toggle");
const navigation = document.querySelector("#cs-navigation");

if (navToggle && navigation) {
  navToggle.addEventListener("click", function () {
    navigation.classList.toggle("cs-active");

    const isOpen = navigation.classList.contains("cs-active");
    navToggle.setAttribute("aria-expanded", isOpen);
    document.body.classList.toggle("cs-open", isOpen);
  });
}

// Booking form submit message
const bookingForm = document.querySelector("#cs-form-490");

if (bookingForm) {
  bookingForm.addEventListener("submit", function (event) {
    event.preventDefault();

    alert("Thank you! Your enquiry has been received. Urban Nest Cafe will contact you soon.");

    bookingForm.reset();
  });
}

// Menu modal
const openMenuButton = document.querySelector("#open-menu");
const navMenuLink = document.querySelector("#nav-menu-link");
const closeMenuButton = document.querySelector("#close-menu");
const menuModal = document.querySelector("#menu-modal");
const menuChoice = document.querySelector("#menu-choice");
const messageBox = document.querySelector("#message-490");

// Function to open menu modal
function openMenu(event) {
  if (event) {
    event.preventDefault();
  }

  if (menuModal) {
    menuModal.classList.add("active");
  }
}

// Open menu when clicking View Menu
if (openMenuButton) {
  openMenuButton.addEventListener("click", openMenu);
}

// Open menu when clicking Food & Drinks in navigation
if (navMenuLink) {
  navMenuLink.addEventListener("click", openMenu);
}

// Close menu
if (closeMenuButton && menuModal) {
  closeMenuButton.addEventListener("click", function () {
    menuModal.classList.remove("active");
  });
}

// Close menu when clicking outside the menu box
if (menuModal) {
  menuModal.addEventListener("click", function (event) {
    if (event.target === menuModal) {
      menuModal.classList.remove("active");
    }
  });
}

// Select menu item and add it to the enquiry message
const menuItems = document.querySelectorAll(".menu-item");

menuItems.forEach(function (item) {
  item.addEventListener("click", function () {
    const selectedItem = item.dataset.item;

    if (menuChoice) {
      menuChoice.textContent = selectedItem + " has been added to your enquiry.";
    }

    if (messageBox) {
      messageBox.value = "I am interested in: " + selectedItem + ". ";
    }

    setTimeout(function () {
      if (menuModal) {
        menuModal.classList.remove("active");
      }

      const contactSection = document.querySelector("#cs-contact-490");

      if (contactSection) {
        contactSection.scrollIntoView({ behavior: "smooth" });
      }

      if (messageBox) {
        messageBox.focus();
      }
    }, 800);
  });
});

// Smooth scroll for booking and contact buttons
const contactSection = document.querySelector("#cs-contact-490");

const scrollButtons = document.querySelectorAll(
  ".book-space-btn, .cs-nav-button"
);

scrollButtons.forEach(function (button) {
  button.addEventListener("click", function (event) {
    if (contactSection) {
      event.preventDefault();
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  });
});
// Auto-select booking type when clicking meeting room buttons
const bookingType = document.querySelector("#booking-type-490");
const meetingRoomLinks = document.querySelectorAll(".book-space-btn");

meetingRoomLinks.forEach(function (link) {
  link.addEventListener("click", function () {
    if (bookingType) {
      bookingType.value = "meeting-room";
    }
  });
});