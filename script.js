// PAGE NAVIGATION
function showPage(pageId) {
  // Hide all pages
  const pages = document.querySelectorAll(".page-content")
  pages.forEach((page) => page.classList.remove("active"))

  // Show selected page
  const selectedPage = document.getElementById(pageId + "-page")
  if (selectedPage) {
    selectedPage.classList.add("active")
  }

  // Update active nav link
  const navLinks = document.querySelectorAll(".nav-link")
  navLinks.forEach((link) => link.classList.remove("active"))

  const activeLink = document.querySelector(`a[onclick*="showPage('${pageId}')"]`)
  if (activeLink) {
    activeLink.classList.add("active")
  }
}

// MODAL FUNCTIONS
function openModal(modalId) {
  const modal = document.getElementById(modalId)
  if (modal) {
    modal.classList.add("active")
    document.body.style.overflow = "hidden"
  }
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId)
  if (modal) {
    modal.classList.remove("active")
    document.body.style.overflow = "auto"
  }
}

// LOGOUT HANDLER
function handleLogout() {
  if (confirm("Are you sure you want to logout?")) {
    alert("Logged out successfully!")
  }
}

// PASSWORD CHANGE
function handlePasswordChange(event) {
  event.preventDefault()
  alert("Password changed successfully!")
  event.target.reset()
}

// SEARCH FUNCTIONS
function searchMembers(searchTerm) {
  const tableRows = document.querySelectorAll(".data-table tbody tr")
  tableRows.forEach((row) => {
    const text = row.textContent.toLowerCase()
    row.style.display = text.includes(searchTerm.toLowerCase()) ? "" : "none"
  })
}

function searchCoaches(searchTerm) {
  const tableRows = document.querySelectorAll(".data-table tbody tr")
  tableRows.forEach((row) => {
    const text = row.textContent.toLowerCase()
    row.style.display = text.includes(searchTerm.toLowerCase()) ? "" : "none"
  })
}

function searchPayments(searchTerm) {
  const tableRows = document.querySelectorAll(".data-table tbody tr")
  tableRows.forEach((row) => {
    const text = row.textContent.toLowerCase()
    row.style.display = text.includes(searchTerm.toLowerCase()) ? "" : "none"
  })
}

function filterSessions(filterValue) {
  if (filterValue) {
    alert("Filter by: " + filterValue)
  }
}

// PROFILE SAVE
function saveProfile(event) {
  event.preventDefault()
  alert("Profile updated successfully!")
  closeModal("edit-profile-modal")
}

// SESSION FUNCTIONS
function addSession(event) {
  event.preventDefault()
  alert("Session added successfully!")
  closeModal("add-session-modal")
}

function editSession(event) {
  event.preventDefault()
  alert("Session updated successfully!")
  closeModal("edit-session-modal")
}

// MEMBER FUNCTIONS
function addMember(event) {
  event.preventDefault()
  alert("Member added successfully!")
  closeModal("add-member-modal")
}

function editMember(event) {
  event.preventDefault()
  alert("Member updated successfully!")
  closeModal("edit-member-modal")
}

// TRACKING FUNCTIONS
function addTracking(event) {
  event.preventDefault()
  alert("Workout logged successfully!")
  closeModal("add-tracking-modal")
}

function editTracking(event) {
  event.preventDefault()
  alert("Workout updated successfully!")
  closeModal("edit-tracking-modal")
}

// GOAL FUNCTIONS
function addGoal(event) {
  event.preventDefault()
  alert("Goal added successfully!")
  closeModal("add-goal-modal")
}

function editGoal(event) {
  event.preventDefault()
  alert("Goal updated successfully!")
  closeModal("edit-goal-modal")
}

// BOOKING FUNCTION
function bookSession(event) {
  event.preventDefault()
  alert("Session booked successfully!")
  closeModal("booking-modal")
}

// PLAN FUNCTIONS
function addPlan(event) {
  event.preventDefault()
  alert("Plan created successfully!")
  closeModal("add-plan-modal")
}

function editPlan(event) {
  event.preventDefault()
  alert("Plan updated successfully!")
  closeModal("edit-plan-modal")
}

// COACH FUNCTIONS
function addCoach(event) {
  event.preventDefault()
  alert("Coach added successfully!")
  closeModal("add-coach-modal")
}

function editCoach(event) {
  event.preventDefault()
  alert("Coach updated successfully!")
  closeModal("edit-coach-modal")
}

// CLOSE MODAL WHEN CLICKING OUTSIDE
window.addEventListener("click", (event) => {
  if (event.target.classList.contains("modal")) {
    event.target.classList.remove("active")
    document.body.style.overflow = "auto"
  }
})

// INITIALIZE ON LOAD
document.addEventListener("DOMContentLoaded", () => {
  const firstPage = document.getElementById("dashboard-page")
  if (firstPage) {
    firstPage.classList.add("active")
  }

  const firstNavLink = document.querySelector(".nav-link")
  if (firstNavLink) {
    firstNavLink.classList.add("active")
  }
})
