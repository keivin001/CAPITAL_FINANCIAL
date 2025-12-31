const btn  = document.querySelector(".menu");
const TaskList = document.querySelector(".container_header");

btn.addEventListener("click", function () {
  if(TaskList.style.display === "block") {
    TaskList.style.display  = "none";
  }else {
    TaskList.style.display = "block";
  }
});

ScrollReveal({
    distance: "50px",
    duration: 800,
    easing: "ease",
    origin: "bottom",
    reset: false
  });
  
  ScrollReveal().reveal("section h1", { delay: 200 });
  ScrollReveal().reveal(".mission_desc, .review_row, .finacial_row", { interval: 150 });

  

  const toggle = document.getElementById("darkToggle");

if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
  document.body.classList.add("dark");
}

toggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
});


const menu = document.querySelector(".menu");
const navbar = document.querySelector(".navbar");

menu.addEventListener("click", () => {
  navbar.classList.toggle("active");
});


// document.querySelectorAll('a[href^="#"]').forEach(anchor => {
//   anchor.addEventListener('click', function(e) {
//       e.preventDefault();
//       document.querySelector(this.getAttribute('href')).scrollIntoView({ behavior: 'smooth' });
//   });
// });
// const darkBtn = document.getElementById("darkToggle");

// darkBtn.addEventListener("click", () => {
// document.body.classList.toggle("dark");
// });

