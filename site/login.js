import { canLogIn } from "./auth.js";

const form = document.getElementById("login");
const message = document.getElementById("message");

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  message.textContent = "";
  const { email, password } = Object.fromEntries(new FormData(form));
  if (!(await canLogIn(email, password))) {
    message.textContent = "Wrong email or password.";
    return;
  }
  sessionStorage.setItem("session", "active");
  location.assign("/dashboard/");
});
