let slideIndex = 0;
const slides = document.querySelectorAll(".slide");

function showSlides() {
  for (let i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }
  slideIndex++;
  if (slideIndex > slides.length) {
    slideIndex = 1;
  }
  slides[slideIndex - 1].style.display = "block";
  setTimeout(showSlides, 3000); // Change image every 3 seconds
}

showSlides();

window.addEventListener("load", () => {
  const bar = document.getElementById("progress-bar");
  const target = bar.getAttribute("data-target");
  setTimeout(() => {
    bar.style.width = target + "%";
    bar.textContent = target + "%";
  }, 200);
});

const buttons = document.querySelectorAll(".collapsible-btn");

buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    btn.classList.toggle("active");
    const content = btn.nextElementSibling;
    if (content.style.display === "block") {
      content.style.display = "none";
    } else {
      content.style.display = "block";
    }
  });
});

function handleSignup(event) {
  event.preventDefault();
  const tag = document.getElementById("username").value;
  const msg = document.getElementById("form-message");
  msg.textContent = `Thanks, ${tag}! You're on the Isolated Turtle Studio playtest list.`;
  event.target.reset();
}