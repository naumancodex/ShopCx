// SHOPCX CUSTOM ALERT
customAlert = document.getElementById("customAlert");

function showAlert(title, message) {

  document.getElementById("alertTitle").textContent = title;
  document.getElementById("alertMessage").textContent = message;

  customAlert.classList.add("active");
}

function closeAlert() {
  customAlert.classList.remove("active");
}

// Close by clicking outside
customAlert.addEventListener("click", function (e) {
  if (e.target === customAlert) {
    closeAlert();
  }
});

