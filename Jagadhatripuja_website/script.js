// NAVBAR DROPDOWN BUTTON

  // 
  


//COUNTDOWN SECTION

let eventDate = new Date("October 26, 2025 18:00:00");
// Store previous values
let prev = { days: null, hours: null, minutes: null, seconds: null };

// Function to update a number with bounce
function updateNumber(id, value) {
  const el = document.getElementById(id);
  if (prev[id] !== value) {            // Only bounce if value changed
    el.classList.remove("bounce-down");
    void el.offsetWidth;                // Trigger reflow
    el.textContent = value < 10 ? `0${value}` : value;
    el.classList.add("bounce-down");    // Play bounce
    prev[id] = value;
  }
}

// Countdown update
function updateCountdown() {
  const now = new Date().getTime();
  let distance = eventDate - now;

  if (distance < 0) {
    eventDate.setFullYear(eventDate.getFullYear() + 1);
    distance = eventDate - now;
  }

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  updateNumber("days", days);
  updateNumber("hours", hours);
  updateNumber("minutes", minutes);
  updateNumber("seconds", seconds);
}

// --- Page load initial bounce ---
updateCountdown();  // numbers bounce on load
setInterval(updateCountdown, 1000); // ticking

// --- Scroll trigger bounce --- 
const countdownSection = document.getElementById("countdownsection");
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      // Re-trigger bounce on all numbers
      ["days","hours","minutes","seconds"].forEach(id => {
        const el = document.getElementById(id);
        el.classList.remove("bounce-down");
        void el.offsetWidth; 
        el.classList.add("bounce-down");
      });
    }
  });
}, { threshold: 0.5 });

observer.observe(countdownSection);

//ABOUT PUJA SECTION 

let aboutAnimated = false;

window.addEventListener('scroll', () => {
  const aboutSection = document.querySelector('.about-puja');
  if (!aboutSection) return;

  const sectionTop = aboutSection.getBoundingClientRect().top;
  
  // Trigger only when user scrolls to the section (ignore page load)
  if (!aboutAnimated && sectionTop < window.innerHeight * 0.85 && sectionTop > 50) {
    aboutSection.classList.add('show');
    aboutAnimated = true; // prevent multiple triggers
  }
});

// TIMING OF PUJA SECTION

// AOS animation initialization
document.addEventListener("DOMContentLoaded", function () {
  AOS.init({
    duration: 800,
    once: true
  });
});

// MAIN PAGE "CLICK HERE" BUTTON SCROLL
const contactBtn = document.getElementById("go-to-contact");

if(contactBtn) {
    contactBtn.addEventListener("click", () => {
        const contactSection = document.getElementById("contact");
        if(contactSection){
            contactSection.scrollIntoView({ behavior: "smooth" });
        }
    });
}
// Auto update copyright year FOOTER
  document.getElementById('year').textContent = new Date().getFullYear();

// Hamburger toggle
// const hamburger = document.querySelector('.hamburger');
// const navLinks = document.querySelector('.nav-links');

// hamburger.addEventListener("click", () => {
//   navLinks.classList.toggle("show");
// });

// ============================
// NAVBAR DROPDOWN + HAMBURGER
// ============================

// --- DROPDOWN TOGGLE ---
document.querySelectorAll('.dropbtn').forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.stopPropagation(); // prevent window click from immediately closing
    const dropdown = e.target.nextElementSibling;
    dropdown.classList.toggle('show');
  });
});

// Click outside to close dropdown
window.addEventListener('click', () => {
  document.querySelectorAll('.dropdown-content').forEach(dd => {
    dd.classList.remove('show');
  });
});

// --- HAMBURGER TOGGLE ---
// const haamburger = document.querySelector('.haamburger');
// const nav_menu = document.querySelector('.nav-menu');

// haamburger.addEventListener('click', () => {
//   haamburger.classList.toggle("active");
//   nav_menu.classList.toggle("active");
// });

const haamburger = document.querySelector(".haamburger");
    const navMenu = document.querySelector(".nav_menu");
    const dropdown = document.querySelector(".dropdown");

    haamburger.addEventListener("click", () => {
      haamburger.classList.toggle("active");
      navMenu.classList.toggle("active");
    });

    // Mobile dropdown toggle
    dropdown.addEventListener("click", (e) => {
      if (window.innerWidth <= 768) {
        e.preventDefault();
        dropdown.classList.toggle("active");
      }
    });

  // Toggle menu
const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('show');
});

// --- Fix: Make dropdown links clickable on mobile ---
document.querySelectorAll(".dropdown_menu a").forEach(link => {
  link.addEventListener("click", (e) => {
    e.stopPropagation(); // prevent dropdown from closing instantly
    const href = link.getAttribute("href");
    if (href) {
      window.location.href = href; // open the correct page
    }
  });
});