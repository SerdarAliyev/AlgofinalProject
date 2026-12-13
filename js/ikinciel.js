
document.addEventListener("DOMContentLoaded", function () {

    const rolexler = document.querySelector(".rolexler");

    if (!rolexler) return;

    let saatlar = JSON.parse(
        localStorage.getItem("satilanSaatlar")
    ) || [];

    saatlar.forEach(saat => {

        const kart = document.createElement("div");

        kart.className = "satilan-kart";
        kart.dataset.id = saat.id;

        kart.innerHTML = `
            <div class="satilan-sekil">
                <img src="${saat.sekiller?.[0] || ""}" alt="Saat">
            </div>

            <h3>${saat.marka || ""} ${saat.model || ""}</h3>

            <p>${saat.komplektasiya || ""}</p>

            <h4>${saat.qiymet || ""} AZN</h4>

            <p>+ ${saat.catdirilma || 0} AZN çatdırılma</p>
        `;

        rolexler.appendChild(kart);

    });

    rolexler.addEventListener("click", function (e) {

        const kart = e.target.closest(".satilan-kart");

        if (!kart) return;

        const secilenSaat = saatlar.find(
            saat => String(saat.id) === String(kart.dataset.id)
        );

        if (!secilenSaat) return;

        const data = {
            model: `${secilenSaat.marka || ""} ${secilenSaat.model || ""}`.trim(),
            seria: secilenSaat.komplektasiya || "",
            product_key: secilenSaat.qiymet || "",
            product_key_2: `${secilenSaat.catdirilma || 0} AZN çatdırılma`,
            melumat: secilenSaat.melumat || "",
            product_img: secilenSaat.sekiller?.[0] || "",
            product_img2: secilenSaat.sekiller?.[1] || "",
            product_img3: secilenSaat.sekiller?.[2] || "",
            product_img4: secilenSaat.sekiller?.[3] || "",
            product_img5: secilenSaat.sekiller?.[4] || "",
            product_img6: secilenSaat.sekiller?.[5] || ""
        };

        localStorage.setItem("card", JSON.stringify(data));

        window.location.href = "detal.html";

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