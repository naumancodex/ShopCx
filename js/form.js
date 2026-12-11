// ============================================
// SHOPCX - LOGIN, SIGNUP & PROFILE SYSTEM
// ============================================

// DOM ELEMENTS
const loginOverlay = document.getElementById("loginOverlay");
const signupOverlay = document.getElementById("signupOverlay");

const signupForm = document.querySelector(".signup-form");
const loginForm = document.querySelector(".login-form");

// Signup error elements
const nameErr = document.getElementById("nameErr");
const emailErr = document.getElementById("emailErr");
const phoneErr = document.getElementById("phoneErr");
const passErr = document.getElementById("passErr");
const confirmPassErr = document.getElementById("confirmPassErr");

// Login error elements
const logEmailErr = document.getElementById("logEmailErr");
const logPassErr = document.getElementById("logPassErr");

// Profile elements
const accountIcon = document.getElementById("accountIcon");
const profileDropdown = document.getElementById("profileDropdown");
const profileAvatar = document.getElementById("profileAvatar");
const profileName = document.getElementById("profileName");
const profileEmail = document.getElementById("profileEmail");
const profilePhone = document.getElementById("profilePhone");
const logoutBtn = document.getElementById("logoutBtn");

// Alert elements
customAlert = document.getElementById("customAlert");
const alertTitle = document.getElementById("alertTitle");
const alertMessage = document.getElementById("alertMessage");
const alertIcon = document.getElementById("alertIcon");


// ============================================
// REGEX VALIDATION
// ============================================

const nameRegex = /^[A-Za-z]+(?:\s[A-Za-z]+)*$/;

const emailRegex =
    /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

const phoneRegex = /^[6-9]\d{9}$/;

const passwordRegex = /^.{6,}$/;


// ============================================
// LOCAL STORAGE
// ============================================

function getUsers() {
    try {
        return JSON.parse(localStorage.getItem("shopCxUsers")) || [];
    } catch (error) {
        return [];
    }
}

function saveUsers(users) {
    localStorage.setItem("shopCxUsers", JSON.stringify(users));
}

function getCurrentUser() {
    const currentEmail = localStorage.getItem("shopCxCurrentUser");

    if (!currentEmail) return null;

    return getUsers().find(
        user => user.email === currentEmail
    ) || null;
}


// ============================================
// CUSTOM ALERT
// ============================================

function notifySuccess(message, title = "Success!") {

    // Use your existing CustomAlert.js function if available.
    if (typeof window.showSuccess === "function") {
        window.showSuccess(message);
        return;
    }

    // Use the existing HTML alert popup.
    if (!customAlert) {
        alert(message);
        return;
    }

    if (alertTitle) alertTitle.textContent = title;
    if (alertMessage) alertMessage.textContent = message;

    if (alertIcon) {
        alertIcon.innerHTML = '<i class="fa-solid fa-check"></i>';
    }

    customAlert.classList.add("active");
}

function closeShopCxAlert() {
    customAlert?.classList.remove("active");
}

window.closeAlert = closeShopCxAlert;


// ============================================
// ERROR HANDLING
// ============================================

function showError(element, message) {
    if (!element) return;

    element.textContent = message;
    element.style.display = "block";
    element.style.visibility = "visible";
}

function clearError(element) {
    if (!element) return;

    element.textContent = "";
    element.style.display = "none";
    element.style.visibility = "hidden";
}

function clearAllErrors() {
    [
        nameErr,
        emailErr,
        phoneErr,
        passErr,
        confirmPassErr,
        logEmailErr,
        logPassErr
    ].forEach(clearError);
}


// ============================================
// OPEN & CLOSE LOGIN / SIGNUP
// ============================================

function openLogin(event) {
    event?.preventDefault();

    signupOverlay?.classList.remove("active");
    loginOverlay?.classList.add("active");

    profileDropdown?.classList.remove("active");

    clearAllErrors();
}

function closeLogin() {
    loginOverlay?.classList.remove("active");
    clearAllErrors();
}

function openSignup(event) {
    event?.preventDefault();

    loginOverlay?.classList.remove("active");
    signupOverlay?.classList.add("active");

    profileDropdown?.classList.remove("active");

    clearAllErrors();
}

function closeSignup() {
    signupOverlay?.classList.remove("active");
    clearAllErrors();
}

function switchToLogin(event) {
    event?.preventDefault();

    closeSignup();
    openLogin();
}

// Make functions available to HTML onclick attributes.
window.openLogin = openLogin;
window.closeLogin = closeLogin;
window.openSignup = openSignup;
window.closeSignup = closeSignup;
window.switchToLogin = switchToLogin;


// ============================================
// UPDATE PROFILE
// ============================================

function updateProfile() {
    const user = getCurrentUser();

    if (user) {

        // Logged-in icon
        if (accountIcon) {
            accountIcon.className = "fa-solid fa-circle-user";
        }

        if (profileAvatar) {
            profileAvatar.textContent =
                user.fullname.charAt(0).toUpperCase();
        }

        if (profileName) {
            profileName.textContent = user.fullname;
        }

        if (profileEmail) {
            profileEmail.textContent = user.email;
        }

        if (profilePhone) {
            profilePhone.textContent = user.phone;
        }

    } else {

        // Guest icon
        if (accountIcon) {
            accountIcon.className = "fa-regular fa-circle-user";
        }

        profileDropdown?.classList.remove("active");

        if (profileAvatar) profileAvatar.textContent = "U";
        if (profileName) profileName.textContent = "Guest User";
        if (profileEmail) profileEmail.textContent = "Not logged in";
        if (profilePhone) profilePhone.textContent = "Not added";
    }
}


// ============================================
// ACCOUNT ICON CLICK
// ============================================

function handleAccountClick() {
    const user = getCurrentUser();

    if (!user) {
        openLogin();
        return;
    }

    profileDropdown?.classList.toggle("active");
}

window.handleAccountClick = handleAccountClick;


// Close profile dropdown when clicking outside.
document.addEventListener("click", function (event) {
    const profileWrapper = document.querySelector(".profile-wrapper");

    if (
        profileWrapper &&
        !profileWrapper.contains(event.target)
    ) {
        profileDropdown?.classList.remove("active");
    }
});


// ============================================
// SIGNUP FORM
// ============================================

if (signupForm) {

    signupForm.addEventListener("submit", function (event) {

        event.preventDefault();
        clearAllErrors();

        const fullname =
            document.getElementById("fullname")?.value.trim() || "";

        const email =
            document.getElementById("signEmail")?.value.trim().toLowerCase() || "";

        const phone =
            document.getElementById("phone")?.value.trim() || "";

        const password =
            document.getElementById("signPassword")?.value || "";

        const confirmPassword =
            document.getElementById("confirmPassword")?.value || "";

        let isValid = true;


        // Full name
        if (!fullname) {
            showError(nameErr, "Please enter your full name.");
            isValid = false;
        } else if (!nameRegex.test(fullname)) {
            showError(nameErr, "Enter a valid name.");
            isValid = false;
        }


        // Email
        if (!email) {
            showError(emailErr, "Please enter your email.");
            isValid = false;
        } else if (!emailRegex.test(email)) {
            showError(emailErr, "Enter a valid email address.");
            isValid = false;
        }


        // Phone
        if (!phone) {
            showError(phoneErr, "Please enter your phone number.");
            isValid = false;
        } else if (!phoneRegex.test(phone)) {
            showError(
                phoneErr,
                "Enter a valid 10-digit Indian mobile number."
            );
            isValid = false;
        }


        // Password
        if (!password) {
            showError(passErr, "Please enter your password.");
            isValid = false;
        } else if (!passwordRegex.test(password)) {
            showError(
                passErr,
                "Password must contain at least 6 characters."
            );
            isValid = false;
        }


        // Confirm password
        if (!confirmPassword) {
            showError(
                confirmPassErr,
                "Please confirm your password."
            );
            isValid = false;
        } else if (password !== confirmPassword) {
            showError(
                confirmPassErr,
                "Passwords do not match."
            );
            isValid = false;
        }


        if (!isValid) return;


        // Check duplicate email
        const users = getUsers();

        const existingUser = users.find(
            user => user.email === email
        );

        if (existingUser) {
            showError(
                emailErr,
                "This email is already registered."
            );
            return;
        }


        // Create user
        const newUser = {
            fullname,
            email,
            phone,
            password
        };

        users.push(newUser);
        saveUsers(users);


        // Automatically login
        localStorage.setItem("shopCxCurrentUser", email);

        updateProfile();

        closeSignup();
        signupForm.reset();

        notifySuccess(
            "Your account has been created successfully!"
        );
    });
}


// ============================================
// LOGIN FORM
// ============================================

if (loginForm) {

    loginForm.addEventListener("submit", function (event) {

        event.preventDefault();
        clearAllErrors();

        const email =
            document.getElementById("loginEmail")?.value.trim().toLowerCase() || "";

        const password =
            document.getElementById("loginPassword")?.value || "";

        let isValid = true;


        // Email validation
        if (!email) {
            showError(logEmailErr, "Please enter your email.");
            isValid = false;
        } else if (!emailRegex.test(email)) {
            showError(logEmailErr, "Enter a valid email address.");
            isValid = false;
        }


        // Password validation
        if (!password) {
            showError(logPassErr, "Please enter your password.");
            isValid = false;
        }


        if (!isValid) return;


        // Check user credentials
        const users = getUsers();

        const user = users.find(
            user =>
                user.email === email &&
                user.password === password
        );

        if (!user) {
            showError(
                logPassErr,
                "Incorrect email or password."
            );
            return;
        }


        // Login successful
        localStorage.setItem("shopCxCurrentUser", user.email);

        updateProfile();

        closeLogin();
        loginForm.reset();

        notifySuccess(
            "Welcome back! You have logged in successfully."
        );
    });
}


// ============================================
// LOGOUT
// ============================================

if (logoutBtn) {

    logoutBtn.addEventListener("click", function () {

        localStorage.removeItem("shopCxCurrentUser");

        updateProfile();

        profileDropdown?.classList.remove("active");

        notifySuccess(
            "You have been logged out successfully!"
        );
    });
}


// ============================================
// CLOSE OVERLAYS BY CLICKING OUTSIDE
// ============================================

loginOverlay?.addEventListener("click", function (event) {
    if (event.target === loginOverlay) {
        closeLogin();
    }
});

signupOverlay?.addEventListener("click", function (event) {
    if (event.target === signupOverlay) {
        closeSignup();
    }
});


// ============================================
// RESTORE SESSION ON PAGE LOAD
// ============================================

updateProfile();
