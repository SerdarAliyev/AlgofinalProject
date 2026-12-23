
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


tarix.addEventListener("input", function () {
    let reqemler = tarix.value.replace(/\D/g, "").slice(0, 4);

    if (reqemler.length >= 3) {
        tarix.value = reqemler.slice(0, 2) + "/" + reqemler.slice(2);
    } else {
        tarix.value = reqemler;
    }
});

// KART MƏLUMATLARINI GÖSTƏRMƏK


const adPreview = document.querySelector("#adPreview");
const kartPreview = document.querySelector("#kartPreview");
const tarixPreview = document.querySelector("#tarixPreview");

// ADI GÖSTƏRMƏK

kartAd.addEventListener("input", function () {
    adPreview.textContent = kartAd.value.toUpperCase() || "KART SAHİBİ";
});

// KART NÖMRƏSİNİ GÖSTƏRMƏK

kartNomre.addEventListener("input", function () {
    let reqemler = kartNomre.value.replace(/\D/g, "").slice(0, 16);

    kartNomre.value = reqemler.replace(/(.{4})/g, "$1 ").trim();

    kartPreview.textContent =
        kartNomre.value || "•••• •••• •••• ••••";
});

// TARİXİ GÖSTƏRMƏK
tarix.addEventListener("input", function () {

    let reqemler = tarix.value.replace(/\D/g, "").slice(0, 4);

    if (reqemler.length > 2) {
        reqemler = reqemler.slice(0, 2) + "/" + reqemler.slice(2);
    }

    tarix.value = reqemler;

    tarixPreview.textContent = reqemler || "MM/YY";

    const ay = Number(reqemler.slice(0, 2));
    const il = Number(reqemler.slice(2, 4));

    if (
        reqemler.length === 5 &&
        (ay < 1 || ay > 12 || il < 26)
    ) {
        tarix.setCustomValidity(
            "Bitmə tarixi 2026-cı ildən əvvəl ola bilməz!"
        );
    } else {
        tarix.setCustomValidity("");
    }

});