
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