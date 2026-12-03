
const btn = document.querySelector("#odenisBtn");
const loading = document.querySelector("#loading");

const kartAd = document.querySelector("#kartAd");
const kartNomre = document.querySelector("#kartNomre");
const tarix = document.querySelector("#tarix");
const cvv = document.querySelector("#cvv");

const xeta = document.querySelector("#xeta");
localStorage.removeItem("odenisStatus");
btn.addEventListener("click", function () {

    if (
        !kartAd.value.trim() ||
        !kartNomre.value.trim() ||
        !tarix.value.trim() ||
        !cvv.value.trim()
    ) {
        xeta.textContent = "Bütün xanaları doldurun!";
        return;
    }

    if (localStorage.getItem("odenisStatus") === "tesdiqlendi") {
        xeta.textContent = "Bu sifariş artıq təsdiqlənib!";
        return;
    }

    xeta.textContent = "";

    let saniye = 5;

    btn.disabled = true;
    btn.textContent = "Emal olunur...";

    loading.style.display = "block";
    loading.textContent = `Yoxlanılır... ${saniye}`;

    const interval = setInterval(function () {

        saniye--;

        loading.textContent = `Yoxlanılır... ${saniye}`;

        if (saniye === 0) {

            clearInterval(interval);

            localStorage.setItem("odenisStatus", "tesdiqlendi");

            window.location.href = "tesdiq.html";

        }

    }, 1000);

});
