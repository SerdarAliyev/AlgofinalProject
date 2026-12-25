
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
    const seher = document.querySelector("#seherSelect").value.trim();
    const olke = document.querySelector(".contry select").selectedOptions[0].textContent;

    if (!ad || !soyad || !nomre || !kuce || !indeks || !seher) {
        alert("Zəhmət olmasa bütün vacib xanaları doldurun!");
        return;
    }

    if (!/^\+?[0-9\s-]{7,20}$/.test(nomre)) {
        alert("Telefon nömrəsini düzgün daxil edin!");
        return;
    }

    const sifarisTarixi = new Date();

    const catdirilmaTarixi = new Date(sifarisTarixi);
    catdirilmaTarixi.setDate(catdirilmaTarixi.getDate() + 10);

    function tarixiFormatla(tarix) {
        const gun = String(tarix.getDate()).padStart(2, "0");
        const ay = String(tarix.getMonth() + 1).padStart(2, "0");
        const il = tarix.getFullYear();

        return `${gun}.${ay}.${il}`;
    }

    const catdirilma = `${tarixiFormatla(sifarisTarixi)} - ${tarixiFormatla(catdirilmaTarixi)}`;
       document.querySelector("#catdirilmaTarixi").textContent =
    "Çatdırılma: " + catdirilma;

    const sifaris = {
        id: Date.now(),
        ad,
        soyad,
        nomre,
        kuce,
        elave,
        indeks,
        seher,
        olke,
        saat: JSON.parse(localStorage.getItem("alis_saat")) || {},
        catdirilma: catdirilma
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
        "#seherSelect": user.seher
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

        const olkeSelect = document.querySelector(".contry select");

        if (olkeSelect && user.olke) {
            const olke = user.olke === "Azerbaycan"
                ? "Azərbaycan"
                : user.olke;

            olkeSelect.value = olke;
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

const olkeSelect = document.querySelector("#olkeSelect");
const seherSelect = document.querySelector("#seherSelect");

const seherler = {
    "Azərbaycan": [
        "Bakı",
        "Gəncə",
        "Sumqayıt",
        "Mingəçevir",
        "Şəki",
        "Lənkəran",
        "Quba",
        "Şamaxı",
        "Qəbələ"
    ],

    "Böyük Britaniya": [
        "London",
        "Manchester",
        "Birmingham",
        "Liverpool",
        "Leeds",
        "Bristol",
        "Glasgow",
        "Edinburgh"
    ],

    "İsveçrə": [
        "Zürich",
        "Geneva",
        "Bern",
        "Basel",
        "Lausanne",
        "Lucerne"
    ],

    "İsveç": [
        "Stockholm",
        "Gothenburg",
        "Malmö",
        "Uppsala"
    ],

    "İspaniya": [
        "Madrid",
        "Barcelona",
        "Valencia",
        "Seville",
        "Malaga",
        "Bilbao"
    ],

    "Cənubi Afrika": [
        "Cape Town",
        "Johannesburg",
        "Pretoria",
        "Durban"
    ],

    "Rumıniya": [
        "Bucharest",
        "Cluj-Napoca",
        "Timișoara",
        "Iași"
    ],

    "Polşa": [
        "Warsaw",
        "Krakow",
        "Gdansk",
        "Wroclaw",
        "Poznan"
    ]
};

olkeSelect.addEventListener("change", function () {

    const secilenOlke = olkeSelect.value;

    seherSelect.innerHTML = "";

    const secim = document.createElement("option");
    secim.value = "";
    secim.textContent = "Şəhər seçin";

    seherSelect.appendChild(secim);

    (seherler[secilenOlke] || []).forEach(function (seher) {

        const option = document.createElement("option");

        option.value = seher;
        option.textContent = seher;

        seherSelect.appendChild(option);

    });

});

olkeSelect.dispatchEvent(new Event("change"));