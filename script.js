const header = document.querySelector("[data-header]");
const form = document.querySelector(".appointment-form");
const finderButtons = document.querySelectorAll(".finder-chips button");

const updateHeader = () => {
  header.classList.toggle("is-scrolled", window.scrollY > 24);
};

window.addEventListener("scroll", updateHeader, { passive: true });
updateHeader();

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const button = form.querySelector("button");
  button.textContent = "Request Sent";
  button.disabled = true;

  setTimeout(() => {
    button.textContent = "Request Callback";
    button.disabled = false;
    form.reset();
  }, 1800);
});

finderButtons.forEach((button) => {
  button.addEventListener("click", () => {
    finderButtons.forEach((item) => item.classList.remove("is-active"));
    button.classList.add("is-active");
  });
});
