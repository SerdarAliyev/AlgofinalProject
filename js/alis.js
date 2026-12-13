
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

tesdiqBtn.addEventListener("click", function (e) {
    e.preventDefault();

    const inputlar = document.querySelectorAll(".melumatlar input");
    const checkbox = document.querySelector(".sec input");

    let xeta = false;

    inputlar.forEach(input => {
        if (input.value.trim() === "") {
            input.style.border = "1px solid red";
            xeta = true;
        }
    });

    if (xeta) {
        alert("Bütün vacib məlumatları doldurun!");
        return;
    }

    if (!checkbox.checked) {
        alert("Şərtləri qəbul edin!");
        return;
    }

    const sifaris = localStorage.getItem("sifarisMelumatlari");

    if (!sifaris) {
        alert("Əvvəlcə Yadda saxla düyməsinə basın!");
        return;
    }

    window.location.href = "odenis.html";
});
// PROFİL MƏLUMATLARINI SİFARİŞ FORMASINA DOLDUR

document.addEventListener("DOMContentLoaded", function () {

    const user = JSON.parse(localStorage.getItem("activeUser"));

    if (!user) return;

    const inputlar = {
        ".ad input": user.ad,
        ".soyad input": user.soyad,
        ".nomre input": user.nomre,
        ".stret input": user.kuce,
        ".input1 input": user.indeks,
        ".input2 input": user.seher
    };

    Object.entries(inputlar).forEach(([selector, value]) => {

        const input = document.querySelector(selector);

        if (input && value) {
            input.value = value;
        }
    });

    const olkeSelect = document.querySelector(".contry select");

    if (olkeSelect && user.olke) {

        let option = [...olkeSelect.options].find(
            item => item.textContent.trim() === user.olke
        );

        if (!option) {
            option = new Option(user.olke, user.olke);
            olkeSelect.add(option);
        }

        olkeSelect.value = option.value;
    }
});


const snowContainer = document.getElementById("snow-container");


// ==========================================
// 26. DİNAMİK QAR DƏNƏLƏRİNİN YARADILMASI
// TƏSADÜFİ ÖLÇÜ, MÖVQE VƏ ANİMASİYA MÜDDƏTİ
// ==========================================

if (snowContainer) {
    function qarYagdir() {
        const qar = document.createElement("span");

        qar.className = "snowflake";
        qar.innerHTML = "❄";

        qar.style.left = Math.random() * 100 + "vw";
        qar.style.fontSize = Math.random() * 20 + 15 + "px";
        qar.style.animationDuration = Math.random() * 5 + 5 + "s";


// ==========================================
// 27. QAR DƏNƏLƏRİNİN SƏHİFƏYƏ ƏLAVƏ EDİLMƏSİ
// 10 SANİYƏDƏN SONRA SİLİNMƏSİ
// ==========================================

        snowContainer.appendChild(qar);

        setTimeout(() => {
            qar.remove();
        }, 10000);
    }


// ==========================================
// 28. HƏR 150 MİLLİSANİYƏDƏN BİR YENİ QAR DƏNƏSİNİN YARADILMASI
// ==========================================

    setInterval(qarYagdir, 150);
}