const items = document.querySelectorAll(".item");

items.forEach(item => {
  const header = item.querySelector(".header");

  header.addEventListener("click", () => {
    item.classList.toggle("active");
    let icon = header.querySelector(".icon");
    icon.textContent = item.classList.contains("active") ? "-" : "+";
  });
});