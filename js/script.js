document.addEventListener("DOMContentLoaded", () => {
  if (window.lucide) window.lucide.createIcons();

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  const sidebar = document.getElementById("sidebar");
  const menuToggle = document.getElementById("menuToggle");
  if (menuToggle && sidebar) {
    menuToggle.addEventListener("click", () => {
      const isOpen = sidebar.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.innerHTML = isOpen ? '<i data-lucide="x"></i>' : '<i data-lucide="menu"></i>';
      if (window.lucide) window.lucide.createIcons();
    });
  }

  const navLinks = document.querySelectorAll(".nav-link");
  navLinks.forEach(link => {
    link.addEventListener("click", () => {
      navLinks.forEach(item => item.classList.remove("active"));
      link.classList.add("active");
      if (window.innerWidth <= 760 && sidebar) {
        sidebar.classList.remove("open");
        if (menuToggle) {
          menuToggle.setAttribute("aria-expanded", "false");
          menuToggle.innerHTML = '<i data-lucide="menu"></i>';
          if (window.lucide) window.lucide.createIcons();
        }
      }
    });
  });

  const searchForm = document.getElementById("searchForm");
  const searchInput = document.getElementById("siteSearch");
  if (searchForm && searchInput) {
    searchForm.addEventListener("submit", event => {
      event.preventDefault();
      const query = searchInput.value.trim().toLowerCase();
      document.querySelectorAll(".search-highlight").forEach(el => el.classList.remove("search-highlight"));
      if (!query) return;
      const targets = [...document.querySelectorAll("main h1, main h2, main p, .nav-link span")];
      const match = targets.find(el => el.textContent.toLowerCase().includes(query));
      if (match) {
        match.classList.add("search-highlight");
        match.scrollIntoView({ behavior: "smooth", block: "center" });
      } else {
        searchInput.setCustomValidity("No matching text found on this page.");
        searchInput.reportValidity();
        searchInput.setCustomValidity("");
      }
    });
  }

  const notificationButton = document.querySelector(".notification-button");
  if (notificationButton) {
    notificationButton.addEventListener("click", () => {
      alert("You are all caught up with your notifications.");
    });
  }
});
