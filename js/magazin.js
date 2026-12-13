const sekiller = document.querySelector(".sekiller")
fetch("../data/sekiller.json")
    .then(res => res.json())
    .then(data => {
        data.forEach((sekill) => {
            sekiller.innerHTML += `
                <div class="secimlerr">
                    <img src="${sekill.img}">
                    <p>${sekill.soz}</p>
                </div>
            `;
        });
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