"use-strict";

const openButton = document.getElementById("open-btn");
const closeButton = document.getElementById("close-btn");
const container = document.querySelector(".container");

openButton.addEventListener("click", () => container.classList.add("show-nav"));

closeButton.addEventListener("click", () =>
  container.classList.remove("show-nav")
);
