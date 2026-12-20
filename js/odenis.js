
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