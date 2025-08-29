// Get button and message element

const helloBtn = document.getElementById("helloBtn");

const msg = document.getElementById("msg");

// Show message when button clicked

helloBtn.addEventListener("click", function() {

  msg.innerHTML = "Thanks for visiting my portfolio, have a great day! 🚀";

  msg.style.color = "green";

  msg.style.fontWeight = "bold";

});