document.getElementById('contactForm').addEventListener('submit', function(e) {
  e.preventDefault();

  const email = document.getElementById('email').value;
  const message = document.getElementById('message').value;

  if (email && message) {
    document.getElementById('form-status').textContent = "Thank you! Your message has been sent.";
    document.getElementById('form-status').style.color = "green";
    
    // Optionally reset form
    this.reset();
  } else {
    document.getElementById('form-status').textContent = "Please fill all fields.";
    document.getElementById('form-status').style.color = "red";
  }
});
