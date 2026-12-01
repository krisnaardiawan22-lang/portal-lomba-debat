const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const loginModal = document.querySelector("#loginModal");
const toast = document.querySelector("#toast");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.addEventListener("click", () => {
  navLinks.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
});

document.querySelectorAll("[data-open-login]").forEach((button) => {
  button.addEventListener("click", () => loginModal.showModal());
});

document.querySelector(".modal-close").addEventListener("click", () => loginModal.close());
loginModal.addEventListener("click", (event) => {
  if (event.target === loginModal) loginModal.close();
});

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.setTimeout(() => toast.classList.remove("show"), 3200);
}

document.querySelector("#registrationForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(event.target);
  const teamData = Object.fromEntries(formData.entries());
  localStorage.setItem("registeredTeam", JSON.stringify(teamData));
  showToast(`Tim ${teamData.team} berhasil terdaftar!`);
  event.target.reset();
});

document.querySelector("#loginForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(event.target);
  const email = formData.get("loginEmail");
  sessionStorage.setItem("participantSession", JSON.stringify({ email, loggedIn: true }));
  loginModal.close();
  showToast("Berhasil masuk. Selamat datang!");
  event.target.reset();
  window.setTimeout(() => {
    window.location.href = "dashboard.html";
  }, 700);
});
