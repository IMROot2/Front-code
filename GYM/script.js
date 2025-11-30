// STAMINA FITNESS CENTRE - MAIN JAVASCRIPT
// Interactive Features & Event Handlers

const bootstrap = window.bootstrap

// Navbar scroll effect
window.addEventListener("scroll", () => {
  const navbar = document.querySelector(".navbar-premium")
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled")
  } else {
    navbar.classList.remove("scrolled")
  }
})

// Smooth scroll navigation
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault()
    const target = document.querySelector(this.getAttribute("href"))
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
    }
  })
})

// Active navigation link on scroll
const sections = document.querySelectorAll("section")
const navLinks = document.querySelectorAll(".nav-link")

window.addEventListener("scroll", () => {
  let current = ""

  sections.forEach((section) => {
    const sectionTop = section.offsetTop
    const sectionHeight = section.clientHeight

    if (window.scrollY >= sectionTop - 200) {
      current = section.getAttribute("id")
    }
  })

  navLinks.forEach((link) => {
    link.classList.remove("active")
    if (link.getAttribute("href").slice(1) === current) {
      link.classList.add("active")
    }
  })
})

// Signup form handler
const signupForm = document.getElementById("signupForm")
if (signupForm) {
  signupForm.addEventListener("submit", function (e) {
    e.preventDefault()

    const formData = new FormData(this)
    const data = Object.fromEntries(formData)

    if (!data.email || !data.password || !data.name || !data.phone) {
      alert("Please fill in all required fields")
      return
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(data.email)) {
      alert("Please enter a valid email address")
      return
    }

    if (data.password.length < 8) {
      alert("Password must be at least 8 characters long")
      return
    }

    alert("Welcome! Your account has been created successfully. Check your email for verification.")
    this.reset()

    const signupModal = document.getElementById("signupModal")
    if (signupModal) {
      const modal = bootstrap.Modal.getInstance(signupModal)
      if (modal) modal.hide()
    }
  })
}

// Signin form handler
const signinForm = document.getElementById("signinForm")
if (signinForm) {
  signinForm.addEventListener("submit", function (e) {
    e.preventDefault()

    const formData = new FormData(this)
    const data = Object.fromEntries(formData)

    if (!data.email || !data.password) {
      alert("Please fill in all required fields")
      return
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(data.email)) {
      alert("Please enter a valid email address")
      return
    }

    alert("Welcome back! You have been logged in successfully.")
    this.reset()

    const signinModal = document.getElementById("signinModal")
    if (signinModal) {
      const modal = bootstrap.Modal.getInstance(signinModal)
      if (modal) modal.hide()
    }
  })
}

// Plan card selection
const planCards = document.querySelectorAll(".plan-card")
planCards.forEach((card) => {
  card.addEventListener("click", function () {
    planCards.forEach((c) => (c.style.borderColor = ""))
    this.style.borderColor = "#ffdf00"
    const planName = this.querySelector("h5")?.textContent || "Plan"
  })
})

// Intersection observer for animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -100px 0px",
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.animation = "fadeInUp 0.8s ease forwards"
      observer.unobserve(entry.target)
    }
  })
}, observerOptions)

document.querySelectorAll(".feature-box, .plan-card, .coach-card, .why-card").forEach((el) => {
  observer.observe(el)
})

// Modal reset on close
const signupModal = document.getElementById("signupModal")
if (signupModal) {
  signupModal.addEventListener("hidden.bs.modal", () => {
    signupForm?.reset()
  })
}

const signinModal = document.getElementById("signinModal")
if (signinModal) {
  signinModal.addEventListener("hidden.bs.modal", () => {
    signinForm?.reset()
  })
}

// Mobile navbar collapse
document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    const navbarCollapse = document.querySelector(".navbar-collapse")
    if (navbarCollapse?.classList.contains("show")) {
      document.querySelector(".navbar-toggler")?.click()
    }
  })
})

// Scroll to top button
const createScrollTopButton = () => {
  const button = document.createElement("button")
  button.id = "scrollTopBtn"
  button.innerHTML = "↑"
  button.style.cssText = `
    position: fixed;
    bottom: 20px;
    right: 20px;
    background-color: #ffdf00;
    color: #0a0a0a;
    border: none;
    width: 45px;
    height: 45px;
    border-radius: 50%;
    cursor: pointer;
    font-size: 1.5rem;
    font-weight: 700;
    display: none;
    z-index: 1000;
    transition: all 0.3s ease;
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
  `

  window.addEventListener("scroll", () => {
    button.style.display = window.scrollY > 300 ? "block" : "none"
  })

  button.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  })

  button.addEventListener("mouseenter", function () {
    this.style.transform = "scale(1.1)"
    this.style.backgroundColor = "#e6cc00"
  })

  button.addEventListener("mouseleave", function () {
    this.style.transform = "scale(1)"
    this.style.backgroundColor = "#ffdf00"
  })

  document.body.appendChild(button)
}

createScrollTopButton()

// Keyboard navigation
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    const modals = document.querySelectorAll(".modal.show")
    modals.forEach((modal) => {
      const bootstrapModal = bootstrap.Modal.getInstance(modal)
      if (bootstrapModal) bootstrapModal.hide()
    })
  }
})

// Initialization
document.addEventListener("DOMContentLoaded", () => {
  console.log("STAMINA FITNESS CENTRE - Professional Fitness Landing Page Loaded!")

  const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'))
  tooltipTriggerList.map((tooltipTriggerEl) => new bootstrap.Tooltip(tooltipTriggerEl))
})
