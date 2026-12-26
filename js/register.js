const ad = document.querySelector("#ad");
const soyad = document.querySelector("#soyad");
const email = document.querySelector(".input input[type='email']");
const parol = document.querySelector(".parol");
const btn = document.querySelector(".btnn button");
const xeta = document.querySelector(".parol-xeta");
const checkbox = document.querySelector(".cehck input");
ad.value = "";
soyad.value = "";
email.value = "";
parol.value = "";

window.addEventListener("pageshow", () => {
    email.value = "";
    parol.value = "";
});

btn.addEventListener("click", (e) => {

    e.preventDefault();

    let adValue = ad.value.trim();
    let soyadValue = soyad.value.trim();
    let emailValue = email.value.trim();
    let parolValue = parol.value;

    xeta.textContent = "";

    if (!adValue || !soyadValue || !emailValue || !parolValue || !email.checkValidity() || !checkbox.checked) {
        return;
    }

    if (parolValue.length < 7) {
        xeta.textContent = "Parol minimum 7 simvol olmalıdır!";
        return;
    }

    let users = JSON.parse(localStorage.getItem("users")) || [];

    let yoxla = users.find(user => user.email === emailValue);

    if (yoxla) {
        xeta.textContent = "Bu email artıq qeydiyyatdan keçib!";
        return;
    }

    let user = {
        ad: adValue,
        soyad: soyadValue,
        email: emailValue,
        parol: parolValue
    };

    users.push(user);

    localStorage.setItem("users", JSON.stringify(users));
    localStorage.setItem("activeUser", JSON.stringify(user));

    const yonlendir = localStorage.getItem("redirectAfterLogin");

    if (yonlendir) {
        localStorage.removeItem("redirectAfterLogin");
        window.location.href = yonlendir;
    } else {
        window.location.href = "index.html";
    }
});


