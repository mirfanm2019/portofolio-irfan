"use strict";

const root = document.documentElement;
const themeToggle = document.querySelector(".theme-toggle");
const themeIcon = document.querySelector(".theme-icon");
const themeLabel = document.querySelector(".theme-label");
const currentYear = document.querySelector("#current-year");

const getPreferredTheme = () => {
  const savedTheme = localStorage.getItem("portfolio-theme");

  if (savedTheme === "light" || savedTheme === "dark") {
    return savedTheme;
  }

  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
};

const applyTheme = (theme) => {
  const isDark = theme === "dark";

  root.dataset.theme = theme;
  themeToggle.setAttribute("aria-pressed", String(isDark));
  themeToggle.setAttribute(
    "aria-label",
    isDark ? "Aktifkan mode terang" : "Aktifkan mode gelap"
  );
  themeIcon.textContent = isDark ? "🌙" : "☀️";
  themeLabel.textContent = isDark ? "Dark Mode" : "Light Mode";
};

applyTheme(getPreferredTheme());

themeToggle.addEventListener("click", () => {
  const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";

  applyTheme(nextTheme);
  localStorage.setItem("portfolio-theme", nextTheme);
});

currentYear.textContent = String(new Date().getFullYear());

const certificateModal = document.querySelector("#certificate-modal");
const certificateModalGrid = document.querySelector("#certificate-modal-grid");
const certificateModalClose = document.querySelector(".certificate-modal-close");
const certificateButtons = document.querySelectorAll("[data-certificate-images]");

const closeCertificateModal = () => {
  if (certificateModal?.open) {
    certificateModal.close();
  }
};

certificateButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const imagePaths = button.dataset.certificateImages
      .split("|")
      .map((imagePath) => imagePath.trim())
      .filter(Boolean);

    certificateModalGrid.replaceChildren();

    imagePaths.forEach((imagePath) => {
      const image = document.createElement("img");
      image.src = imagePath;
      image.alt = "Sertifikat prestasi";
      certificateModalGrid.appendChild(image);
    });

    certificateModalGrid.classList.toggle(
      "certificate-modal-grid--single",
      imagePaths.length === 1
    );
    certificateModalGrid.classList.toggle(
      "certificate-modal-grid--multiple",
      imagePaths.length > 1
    );

    certificateModal.showModal();
  });
});

certificateModalClose?.addEventListener("click", closeCertificateModal);

certificateModal?.addEventListener("click", (event) => {
  const bounds = certificateModal.getBoundingClientRect();
  const clickedOutside =
    event.clientX < bounds.left ||
    event.clientX > bounds.right ||
    event.clientY < bounds.top ||
    event.clientY > bounds.bottom;

  if (clickedOutside) {
    closeCertificateModal();
  }
});

certificateModal?.addEventListener("close", () => {
  certificateModalGrid.replaceChildren();
});