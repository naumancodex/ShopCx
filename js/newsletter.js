
/* =====================================
   SHOPCX NEWSLETTER FUNCTIONALITY
===================================== */

// Get HTML elements

const newsletterForm = document.getElementById("newsletterForm");
const newsletterEmail = document.getElementById("newsletterEmail");

const newsletterModal = document.getElementById("newsletterModal");
const newsletterClose = document.getElementById("newsletterClose");
const newsletterOk = document.getElementById("newsletterOk");

const newsletterTitle = document.getElementById("newsletterTitle");
const newsletterMessage = document.getElementById("newsletterMessage");
const newsletterIcon = document.getElementById("newsletterIcon");


// Local storage key

const NEWSLETTER_KEY = "shopcx_newsletter_subscribers";


// Open popup function

function openNewsletterPopup(title, message, icon) {

    newsletterTitle.innerHTML = title;
    newsletterMessage.textContent = message;

    newsletterIcon.innerHTML = `<i class="${icon}"></i>`;

    newsletterModal.classList.add("active");

    newsletterModal.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";

    newsletterClose.focus();
}


// Close popup function

function closeNewsletterPopup() {

    newsletterModal.classList.remove("active");

    newsletterModal.setAttribute("aria-hidden", "true");

    document.body.style.overflow = "";

}


// Get existing subscribers

function getNewsletterSubscribers() {

    try {

        const subscribers = localStorage.getItem(NEWSLETTER_KEY);

        return subscribers ? JSON.parse(subscribers) : [];

    } catch (error) {

        console.error("Could not read newsletter subscribers:", error);

        return [];

    }

}


// Save new subscriber

function saveNewsletterSubscriber(email) {

    try {

        const subscribers = getNewsletterSubscribers();

        subscribers.push({
            email: email,
            subscribedAt: new Date().toISOString()
        });

        localStorage.setItem(
            NEWSLETTER_KEY,
            JSON.stringify(subscribers)
        );

        return true;

    } catch (error) {

        console.error("Could not save newsletter subscriber:", error);

        return false;

    }

}


// Validate email

function validateNewsletterEmail(email) {

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    return emailPattern.test(email);

}


// Handle newsletter submission

newsletterForm.addEventListener("submit", function (event) {

    // Stop page refresh

    event.preventDefault();


    // Get email and normalize it

    const email = newsletterEmail.value.trim().toLowerCase();


    // Check empty email

    if (email === "") {

        openNewsletterPopup(
            'Email <span>Required!</span>',
            "Please enter your email address before subscribing.",
            "fa-solid fa-circle-exclamation"
        );

        return;

    }


    // Check email format

    if (!validateNewsletterEmail(email)) {

        openNewsletterPopup(
            'Invalid <span>Email!</span>',
            "Please enter a valid email address and try again.",
            "fa-solid fa-circle-exclamation"
        );

        return;

    }


    // Get current subscribers

    const subscribers = getNewsletterSubscribers();


    // Check duplicate email

    const alreadySubscribed = subscribers.some(function (subscriber) {

        return subscriber.email.toLowerCase() === email;

    });


    if (alreadySubscribed) {

        openNewsletterPopup(
            'Already <span>Subscribed!</span>',
            "This email address is already registered with ShopCx.",
            "fa-solid fa-circle-info"
        );

        newsletterForm.reset();

        return;

    }


    // Save subscriber

    const saved = saveNewsletterSubscriber(email);


    if (!saved) {

        openNewsletterPopup(
            'Storage <span>Unavailable!</span>',
            "Your browser could not save this subscription. Please try again.",
            "fa-solid fa-triangle-exclamation"
        );

        return;

    }


    // Show success popup

    openNewsletterPopup(
        'You’re <span>Subscribed!</span>',
        "Thank you for joining ShopCx. Stay tuned for exciting updates!",
        "fa-solid fa-envelope-circle-check"
    );


    // Clear input

    newsletterForm.reset();

});


// Close popup using close button

newsletterClose.addEventListener("click", closeNewsletterPopup);


// Close popup using Continue Shopping button

newsletterOk.addEventListener("click", closeNewsletterPopup);


// Close popup when clicking outside the box

newsletterModal.addEventListener("click", function (event) {

    if (event.target === newsletterModal) {

        closeNewsletterPopup();

    }

});


// Close popup using Escape key

document.addEventListener("keydown", function (event) {

    if (
        event.key === "Escape" &&
        newsletterModal.classList.contains("active")
    ) {

        closeNewsletterPopup();

    }

});
