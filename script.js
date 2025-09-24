// Welcome message
window.onload = function () {
  alert("Welcome to the Student Registration Portal!");
};

// Form validation
document.getElementById("registrationForm").addEventListener("submit", function (event) {
  event.preventDefault();

  let fullname = document.getElementById("fullname").value.trim();
  let email = document.getElementById("email").value.trim();
  let course = document.getElementById("course").value;

  // Check required fields
  if (!fullname || !email || !course) {
    alert("Please fill all required fields.");
    return;
  }

  // Email format validation
  let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!email.match(emailPattern)) {
    alert("Invalid email format.");
    return;
  }

  alert("Registration submitted successfully!");
});