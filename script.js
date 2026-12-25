
// ===== VOS RÉGLAGES =====
const CONFIG = {
  clientId: "1583921818966949981",
  permissions: "93184",
  supportUrl: ""
};
// ========================

document.querySelectorAll("[data-invite]").forEach(link => {
  if (CONFIG.clientId) {
    link.href = `https://discord.com/oauth2/authorize?client_id=${CONFIG.clientId}&permissions=${CONFIG.permissions}&scope=bot%20applications.commands`;
    link.target = "_blank";
    link.rel = "noopener";
  } else {
    link.addEventListener("click", e => {
      e.preventDefault();
      alert("Le lien d'invitation n'est pas encore configuré.");
    });
  }
});

if (CONFIG.supportUrl) {
  document.querySelectorAll("[data-support]").forEach(link => {
    link.href = CONFIG.supportUrl;
    link.hidden = false;
  });
}

// Menu mobile
const burger = document.querySelector(".burger");
const menu = document.querySelector(".menu");

burger.addEventListener("click", () => {
  burger.setAttribute("aria-expanded", menu.classList.toggle("open"));
});

menu.addEventListener("click", e => {
  if (e.target.tagName === "A") {
    menu.classList.remove("open");
    burger.setAttribute("aria-expanded", "false");
  }
});

// Filtres des commandes
const filters = document.querySelectorAll("[data-filter]");

filters.forEach(button => button.addEventListener("click", () => {
  filters.forEach(b => b.classList.toggle("active", b === button));

  document.querySelectorAll("[data-cat]").forEach(card => {
    card.hidden = button.dataset.filter !== "all" && card.dataset.cat !== button.dataset.filter;
  });
}));

// Apparition au défilement
if ("IntersectionObserver" in window) {
  document.documentElement.classList.add("js");

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  });

  document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
}

// Année automatique
document.getElementById("year").textContent = new Date().getFullYear();
