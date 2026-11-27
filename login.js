const ALLOWED_EMAIL = "muhammaddiyor@gmail.com";
const ALLOWED_PASSWORD = "md2014";

const form = document.getElementById("loginForm");
const errorBox = document.getElementById("loginError");

form.addEventListener("submit", (event) => {
    event.preventDefault();
    const email = document.getElementById("email").value.trim().toLowerCase();
    const password = document.getElementById("password").value;

    if (email !== ALLOWED_EMAIL) {
        errorBox.hidden = false;
        errorBox.textContent = "Faqat muhammaddiyor@gmail.com orqali kirish mumkin.";
        return;
    }
    if (password !== ALLOWED_PASSWORD) {
        errorBox.hidden = false;
        errorBox.textContent = "Parol noto‘g‘ri.";
        return;
    }

    localStorage.setItem("bmw_market_user", ALLOWED_EMAIL);
    location.replace("./index.html");
});
