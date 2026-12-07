
const contactForm = document.querySelector("#contactForm");

contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const email = document.querySelector("#email").value.trim();
    const subject = document.querySelector("#subject").value;
    const message = document.querySelector("#message").value.trim();

    if (!email || !subject || !message) {
        alert("Bütün vacib xanaları doldurun!");
        return;
    }

    document.querySelector("#successMessage").textContent =
        "Mesajınız qəbul edildi!";

    contactForm.reset();
});
