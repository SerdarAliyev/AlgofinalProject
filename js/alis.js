
function girisiYoxla() {
    const aktivUser = localStorage.getItem("activeUser");

    if (!aktivUser) {
        window.location.replace("index.html");
        return false;
    }

    return true;
}

if (girisiYoxla()) {
    let saat = JSON.parse(localStorage.getItem("alis_saat"));

    if (saat) {
        let kart = document.querySelector(".saat_haqqinda");

        kart.querySelector("img").src = saat.product_img;
        kart.querySelectorAll("h4")[0].textContent = saat.model;
    }
}

// Sifariş məlumatlarını yadda saxla
const yaddaSaxla = document.querySelector(".butonlar button");

yaddaSaxla.addEventListener("click", function () {

    const ad = document.querySelector(".ad input").value.trim();
    const soyad = document.querySelector(".soyad input").value.trim();
    const nomre = document.querySelector(".nomre input").value.trim();
    const kuce = document.querySelector(".stret input").value.trim();
    const elave = document.querySelector(".line input").value.trim();
    const indeks = document.querySelector(".input1 input").value.trim();
    const seher = document.querySelector(".input2 input").value.trim();
    const olke = document.querySelector(".contry select").selectedOptions[0].textContent;

    if (!ad || !soyad || !nomre || !kuce || !indeks || !seher) {
        alert("Zəhmət olmasa bütün vacib xanaları doldurun!");
        return;
    }

    if (!/^\+?[0-9\s-]{7,20}$/.test(nomre)) {
        alert("Telefon nömrəsini düzgün daxil edin!");
        return;
    }

    const sifaris = {
        ad,
        soyad,
        nomre,
        kuce,
        elave,
        indeks,
        seher,
        olke,
        saat: JSON.parse(localStorage.getItem("alis_saat")) || {},
        catdirilma: "19.11.2026 - 27.11.2026"
    };
    localStorage.setItem("sifarisMelumatlari", JSON.stringify(sifaris));

    alert("Ünvan məlumatları yadda saxlanıldı!");
});

window.addEventListener("pageshow", function () {
    girisiYoxla();
});
const tesdiqBtn = document.querySelector(".sumbitt button");

tesdiqBtn.addEventListener("click", function () {
    const sifaris = localStorage.getItem("sifarisMelumatlari");

    if (!sifaris) {
        alert("Əvvəlcə ünvan məlumatlarını yadda saxlayın!");
        return;
    }

    window.location.href = "odenis.html";
    localStorage.removeItem("odenisStatus");
});